import express from 'express';
import jwt from 'jsonwebtoken';
import Attempt from '../models/Attempt.js';
import Question from '../models/Question.js';

const router = express.Router();

function auth(req,res,next){
  const name = process.env.COOKIE_NAME || 'lm_jwt';
  const token = req.cookies[name];
  if(!token) return res.status(401).json({ message: 'Unauthorized' });
  try{ req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch{ return res.status(401).json({ message: 'Unauthorized' }) }
}

router.post('/start', auth, async (_req,res)=>{
  const count = Number(process.env.QUESTION_COUNT) || 10;
  const questions = await Question.aggregate([{ $sample: { size: count } }]);
  const safe = questions.map(q=>({_id:q._id, text:q.text, options:q.options }));
  res.json({ attemptId: null, durationSeconds: (Number(process.env.EXAM_DURATION_MINUTES)||10)*60, questions: safe });
});

router.post('/submit', auth, async (req,res)=>{
  const { answers } = req.body || { answers: [] };
  let score = 0;
  const details = [];
  for(const ans of answers){
    const q = await Question.findById(ans.question);
    if(!q) continue;
    const userAns = Number(ans.selectedIndex);
    if(userAns === Number(q.correctIndex)) score++;
    details.push({ question: q.text, options: q.options, userAnswer: userAns, correctAnswer: q.correctIndex });
  }
  const attempt = await Attempt.create({ user: req.user.id, score, total: details.length, answers });
  res.json({ attemptId: attempt._id, score, total: details.length, details });
});

router.get('/result/:id', auth, async (req,res)=>{
  const attempt = await Attempt.findById(req.params.id).populate('answers.question');
  if(!attempt) return res.status(404).json({ message: 'Not found' });
  const details = attempt.answers.map(a => ({
    question: a.question.text,
    options: a.question.options,
    userAnswer: a.selectedIndex,
    correctAnswer: a.question.correctIndex
  }));
  res.json({ score: attempt.score, total: attempt.total, details, createdAt: attempt.createdAt });
});

export default router;
