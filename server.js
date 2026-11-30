const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  {id:1,name:'أرز مصري فاخر 5ك',price:120,oldPrice:140,cat:'بقالة',stock:20},
  {id:2,name:'زيت عباد الشمس 1ل',price:85,oldPrice:95,cat:'بقالة',stock:30},
  {id:3,name:'شاي أحمر 100 كيس',price:65,oldPrice:75,cat:'مشروبات',stock:25},
  {id:4,name:'قهوة تركي 200ج',price:95,oldPrice:110,cat:'مشروبات',stock:15},
  {id:5,name:'سكر أبيض 1ك',price:35,oldPrice:40,cat:'بقالة',stock:40},
  {id:6,name:'مناديل ورقية 5 علب',price:55,oldPrice:65,cat:'منظفات',stock:30},
  {id:7,name:'صابون سائل 1ل',price:45,oldPrice:55,cat:'منظفات',stock:20},
  {id:8,name:'مكرونة 500ج',price:18,oldPrice:22,cat:'بقالة',stock:50},
  {id:9,name:'لبن بودرة 400ج',price:110,oldPrice:125,cat:'بقالة',stock:12},
  {id:10,name:'عسل نحل 500ج',price:150,oldPrice:175,cat:'بقالة',stock:10},
  {id:11,name:'نسكافيه 200ج',price:130,oldPrice:145,cat:'مشروبات',stock:18},
  {id:12,name:'مسحوق غسيل 2ك',price:90,oldPrice:105,cat:'منظفات',stock:22}
];
let orders = [];
let nextOrderId = 1;

app.get('/health', (req,res)=>res.json({status:'ok',time:new Date().toISOString()}));
app.get('/api/products',(req,res)=>res.json(products));
app.get('/api/orders',(req,res)=>res.json(orders));
app.post('/api/orders',(req,res)=>{
  const {name,address,phone,items,total}=req.body||{};
  if(!name||!items||!items.length) return res.status(400).json({error:'missing order'});
  const order={id:nextOrderId++,name,address,phone,items,total,delivery:15,status:'جديد',created:new Date().toISOString()};
  orders.unshift(order);
  res.json(order);
});
app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,'0.0.0.0',()=>console.log(`Store listening on ${PORT}`));
