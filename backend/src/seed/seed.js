import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Question from '../models/Question.js';

dotenv.config();

const qs = [
  { text:'Which HTTP method is idempotent for full update?', options:[{text:'POST'},{text:'PUT'},{text:'PATCH'},{text:'CONNECT'}], correctIndex:1 },
  { text:'React hook for state?', options:[{text:'useMemo'},{text:'useEffect'},{text:'useState'},{text:'useRef'}], correctIndex:2 },
  { text:'A NoSQL database is:', options:[{text:'PostgreSQL'},{text:'MongoDB'},{text:'MySQL'},{text:'SQLite'}], correctIndex:1 },
  { text:'JWT signatures ensure:', options:[{text:'Confidentiality'},{text:'Integrity'},{text:'Compression'},{text:'Obfuscation'}], correctIndex:1 },
  { text:'Array method to filter?', options:[{text:'map'},{text:'reduce'},{text:'filter'},{text:'forEach'}], correctIndex:2 },
  { text:'CSS framework used here?', options:[{text:'Bootstrap'},{text:'Tailwind'},{text:'Bulma'},{text:'Chakra'}], correctIndex:1 },
  { text:'2 + 2 = ?', options:[{text:'3'},{text:'4'},{text:'5'},{text:'22'}], correctIndex:1 },
  { text:'Node.js runtime is built on:', options:[{text:'Ruby'},{text:'V8'},{text:'CPython'},{text:'JVM'}], correctIndex:1 },
  { text:'Express is a _____ framework.', options:[{text:'Python'},{text:'PHP'},{text:'Node.js'},{text:'Java'}], correctIndex:2 },
  { text:'Vite is primarily a:', options:[{text:'Testing lib'},{text:'Build tool'},{text:'DB'},{text:'Server'}], correctIndex:1 }
];

(async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI);
    await Question.deleteMany({});
    await Question.insertMany(qs);
    console.log('Seeded', qs.length, 'questions');
    process.exit(0);
  }catch(e){
    console.error(e);
    process.exit(1);
  }
})();
