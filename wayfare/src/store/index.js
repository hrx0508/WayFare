import {configureStore,createSlice} from '@reduxjs/toolkit'
const load=()=>{try{return JSON.parse(localStorage.getItem('wayfare'))||[]}catch{return[]}}
const slice=createSlice({name:'bookings',initialState:load,reducers:{
 book:(s,a)=>{s.unshift(a.payload)},
 cancel:(s,a)=>{s.find(b=>b.id===a.payload).cancelled=true}}})
export const {book,cancel}=slice.actions
export const store=configureStore({reducer:{bookings:slice.reducer}})
store.subscribe(()=>localStorage.setItem('wayfare',JSON.stringify(store.getState().bookings)))
