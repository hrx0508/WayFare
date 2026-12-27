export const routes=[['Delhi','Jaipur',550,330],['Bhopal','Indore',350,225],['Mumbai','Pune',450,210],['Bangalore','Chennai',650,390],['Hyderabad','Vijayawada',500,300],['Ahmedabad','Udaipur',600,300]]
const kinds=[['Northline Travels','AC Sleeper',1.6,'21:30',4.6],['CityHop Express','AC Seater',1.2,'07:00',4.2],['Sahyatri Lines','Non-AC Seater',0.8,'14:15',3.7]]
export const buses=routes.flatMap(([from,to,fare,mins],r)=>kinds.map(([name,type,x,dep,rating],k)=>({
 id:`${r}-${k}`,from,to,name,type,dep,mins,rating,price:Math.round(fare*x),
 seats:Array.from({length:type.includes('Sleeper')?24:32},(_,i)=>`S${i+1}`),
 booked:[2,7,11,18].map(n=>`S${n+k}`),female:['S5','S6'],
 boarding:`${from} Central Bus Stand`,dropping:`${to} Main Bus Stand`})))
export const cities=[...new Set(routes.flatMap(r=>[r[0],r[1]]))]
export const today=()=>new Date().toLocaleDateString('en-CA')
export const arrival=b=>{const [h,m]=b.dep.split(':').map(Number),t=h*60+m+b.mins;return `${String(Math.floor(t/60)%24).padStart(2,'0')}:${String(t%60).padStart(2,'0')}${t>=1440?' (+1 day)':''}`}
export const fare=(price,n)=>{const base=price*n,tax=Math.round(base*.05),fee=n?25:0;return{base,tax,fee,total:base+tax+fee}}
