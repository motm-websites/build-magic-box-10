import type { Job, Machine } from "@/types";
const wait = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));
const jobs: Job[] = [
  { id:"JOB-20481", factory_id:"fac-2", machine_id:"m-1", skill_id:"hyd", title:"Hydraulic Press HP-04", description:"Oil pressure dropping", location:"Bay 4, Plant 2 · Chakan", time:"09:30", amount:2850, photo_url:null, urgency:"high", status:"in_progress", technician_id:"tech-1", created_at:"2026-09-28T08:02:00+05:30", accepted_at:"2026-09-28T08:15:00+05:30", completed_at:null, scene:"gauge" },
  { id:"JOB-20492", factory_id:"fac-1", machine_id:"m-2", skill_id:"compressor", title:"Compressor C-12", description:"High vibration alarm", location:"Plant 2, Chakan", time:"09:30", amount:2200, photo_url:null, urgency:"high", status:"accepted", technician_id:"tech-1", created_at:"2026-09-28T08:40:00+05:30", accepted_at:"2026-09-28T08:46:00+05:30", completed_at:null, scene:"gauge" },
  { id:"JOB-20476", factory_id:"fac-3", machine_id:"m-3", skill_id:"elec", title:"Conveyor Line 3", description:"Belt misalignment", location:"Plant 1, Bhosari", time:"11:00", amount:1750, photo_url:null, urgency:"medium", status:"on_the_way", technician_id:"tech-1", created_at:"2026-09-28T07:35:00+05:30", accepted_at:"2026-09-28T07:50:00+05:30", completed_at:null, scene:"conveyor" },
  { id:"JOB-20461", factory_id:"fac-4", machine_id:"m-4", skill_id:"other", title:"Cooling Tower CT-2", description:"Quarterly PM check", location:"Utilities, Ranjangaon", time:"14:30", amount:1600, photo_url:null, urgency:"low", status:"reported", technician_id:null, created_at:"2026-09-27T15:00:00+05:30", accepted_at:null, completed_at:null, scene:"turbine" },
  { id:"JOB-20394", factory_id:"fac-1", machine_id:"m-5", skill_id:"cnc", title:"CNC Mill VMC-08", description:"Spindle overheating", location:"MIDC Pimpri", time:"17 Sep", amount:3200, photo_url:null, urgency:"medium", status:"done", technician_id:"tech-1", created_at:"2026-09-17T10:00:00+05:30", accepted_at:"2026-09-17T10:12:00+05:30", completed_at:"2026-09-17T13:44:00+05:30", scene:"factory" }
];
const machines: Machine[] = [
  { id:"m-1", factory_id:"fac-2", name:"Hydraulic Press HP-04", type:"Hydraulic press", brand:"Bharat Hydraulics", lastRepair:"Today", jobsCount:4 },
  { id:"m-2", factory_id:"fac-1", name:"Compressor C-12", type:"Rotary compressor", brand:"Atlas Copco", lastRepair:"12 Sep", jobsCount:3 },
  { id:"m-3", factory_id:"fac-3", name:"Conveyor Line 3", type:"Belt conveyor", brand:"Siemens", lastRepair:"04 Sep", jobsCount:2 },
  { id:"m-5", factory_id:"fac-1", name:"CNC Mill VMC-08", type:"CNC mill", brand:"Jyoti CNC", lastRepair:"17 Sep", jobsCount:5 }
];
export async function getJobs(){ await wait(); return jobs; }
export async function getJob(id: string): Promise<Job>{ await wait(); const job=jobs.find((item)=>item.id===id) ?? jobs.at(0); if(!job) throw new Error("Job not found"); return job; }
export async function getMachines(){ await wait(); return machines; }
export async function getEarnings(){ await wait(); return { total: 28450, weeks:[5200,7100,6800,9350], completed: jobs.filter(j=>j.status==="done") }; }
export async function submitMock<T>(value:T){ await wait(500); return value; }
