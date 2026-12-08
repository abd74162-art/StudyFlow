/* Local persistence and sample data. No network requests. */
const Store = (() => {
  const KEY = 'studyflow.v1';
  const date = (offset = 0) => { const d = new Date(); d.setDate(d.getDate()+offset); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const defaults = () => ({version:1,settings:{name:'Student',theme:'light'},courses:[],tasks:[],exams:[]});
  function sample(){ const s=defaults(); s.courses=[
    {id:'c1',name:'Data Mining',code:'CS301',credits:5,color:'purple',mid:82,assignment:90,final:null},
    {id:'c2',name:'Computer Networks',code:'CS305',credits:5,color:'blue',mid:72,assignment:88,final:null},
    {id:'c3',name:'Probability & Statistics',code:'MATH204',credits:4,color:'green',mid:65,assignment:85,final:null},
    {id:'c4',name:'Software Project Management',code:'CS310',credits:4,color:'orange',mid:90,assignment:95,final:null}
  ]; s.tasks=[{id:'t1',title:'Finish data mining report',course:'c1',due:date(1),priority:'High',done:false},{id:'t2',title:'Review TCP and UDP',course:'c2',due:date(3),priority:'Medium',done:false},{id:'t3',title:'Complete practice questions',course:'c3',due:date(),priority:'Low',done:true}]; s.exams=[{id:'e1',title:'Data Mining Final',course:'c1',date:date(7),time:'10:00',location:'Room C104'},{id:'e2',title:'Networks Final',course:'c2',date:date(12),time:'13:00',location:'Room A106'}]; return s; }
  let available=true;
  function save(data){try{localStorage.setItem(KEY,JSON.stringify(data));available=true;return true;}catch(e){available=false;return false;}}
  function load(){try{const raw=localStorage.getItem(KEY); if(raw){const data=JSON.parse(raw);if(data.version===1&&data.settings&&Array.isArray(data.courses)&&Array.isArray(data.tasks)&&Array.isArray(data.exams))return data;}}catch(e){available=false;}const data=sample();save(data);return data;}
  return {load,save,defaults,sample,id,date,get available(){return available;}};
})();
