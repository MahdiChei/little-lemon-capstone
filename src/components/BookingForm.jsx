import {useMemo,useState} from "react";
import {getAvailableTimes,getTodayString} from "../data/availability.js";
const initial={date:getTodayString(),time:"18:00",guests:"2",occasion:"Birthday",name:"",email:""};
function validate(v){const e={};if(!v.date)e.date="Choose a reservation date.";else if(v.date<getTodayString())e.date="The date cannot be in the past.";if(!v.time)e.time="Choose an available time.";if(+v.guests<1||+v.guests>10)e.guests="Choose between 1 and 10 guests.";if(!v.name.trim())e.name="Enter the name for the reservation.";if(!v.email.trim())e.email="Enter your email address.";else if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v.email))e.email="Enter a valid email address.";return e;}
export default function BookingForm(){
 const [v,setV]=useState(initial),[errors,setErrors]=useState({}),[message,setMessage]=useState("");
 const times=useMemo(()=>getAvailableTimes(v.date),[v.date]);
 function update(k,value){setV(old=>{const n={...old,[k]:value};if(k==="date"&&!getAvailableTimes(value).includes(n.time))n.time=getAvailableTimes(value)[0]||"";return n;});setErrors(old=>({...old,[k]:undefined}));setMessage("");}
 function submit(e){e.preventDefault();const found=validate(v);setErrors(found);if(Object.keys(found).length)return;
 const item={...v,guests:+v.guests,createdAt:new Date().toISOString()};
 try{const old=JSON.parse(localStorage.getItem("little-lemon-reservations")||"[]");localStorage.setItem("little-lemon-reservations",JSON.stringify([...old,item]));}catch{}
 setMessage(`Thank you, ${v.name.trim()}! Your table request for ${v.guests} guest(s) on ${v.date} at ${v.time} has been received.`);
 setV(old=>({...old,name:"",email:""}));
 }
 const error=k=>errors[k]?<span className="error" id={k+"-error"}>{errors[k]}</span>:null;
 return <section className="booking" id="reserve" aria-labelledby="booking-title"><div className="intro"><p className="eyebrow">A table is waiting</p><h2 id="booking-title">Reserve your table</h2><p>Make it a little more memorable. Choose a date and time, and we’ll take care of the rest.</p></div>
 <form onSubmit={submit} noValidate><div className="fields">
 {[
 ["date","Choose date","date"],["time","Choose time","select"],["guests","Number of guests","guests"],["occasion","Occasion","occasion"],["name","Your name","text"],["email","Email address","email"]
 ].map(([key,label,type])=><div className="field" key={key}><label htmlFor={key}>{label}{["date","time","guests","name","email"].includes(key)&&" *"}</label>
 {type==="date"?<input id={key} type="date" min={getTodayString()} value={v.date} onChange={e=>update(key,e.target.value)} required aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+"-error":undefined}/>:
 type==="select"?<select id={key} value={v.time} onChange={e=>update(key,e.target.value)} aria-invalid={!!errors[key]}>{times.map(t=><option key={t}>{t}</option>)}</select>:
 type==="guests"?<select id={key} value={v.guests} onChange={e=>update(key,e.target.value)}>{Array.from({length:10},(_,i)=><option key={i+1} value={i+1}>{i+1} {i===0?"guest":"guests"}</option>)}</select>:
 type==="occasion"?<select id={key} value={v.occasion} onChange={e=>update(key,e.target.value)}>{["Birthday","Anniversary","Engagement","Business","Just because"].map(x=><option key={x}>{x}</option>)}</select>:
 <input id={key} type={type} value={v[key]} autoComplete={key==="name"?"name":key==="email"?"email":undefined} placeholder={key==="name"?"Full name":"you@example.com"} onChange={e=>update(key,e.target.value)} required aria-invalid={!!errors[key]} aria-describedby={errors[key]?key+"-error":undefined}/>}
 {error(key)}</div>)}</div><button className="submit" type="submit">Confirm reservation →</button><p className="fine">* Required fields. Demo reservations are stored in this browser only.</p><div role="status" aria-live="polite">{message&&<p className="success">{message}</p>}{Object.keys(errors).length>0&&<p className="error-summary">Please check the highlighted fields and try again.</p>}</div></form></section>
}