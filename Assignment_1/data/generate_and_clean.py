"""Reproduce the synthetic café dataset and cleaning evidence. Python 3, standard library only."""
from pathlib import Path
from datetime import date, datetime, timedelta
import random, json, copy, csv
from collections import Counter
ROOT=Path(__file__).resolve().parent
rng=random.Random(75)
def save(path,obj):
    (ROOT/path).write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
def ids(prefix,n):
    return [f'{prefix}{x}' for x in rng.sample(range(1000,9999),n)]
cids,pids,oids,iids=ids('C',50),ids('P',30),ids('O',150),ids('I',300)
first='Aarav Aditi Ananya Arjun Dev Diya Isha Kabir Karan Kiara Meera Naina Neha Riya Rohan Saanvi Sameer Tara Varun Vihaan'.split()
last='Sharma Verma Gupta Mehta Kapoor Singh Bhatia Sethi Malhotra Jain'.split()
areas=['Noida Sector 62','Noida Sector 18','Noida Sector 137','Noida Sector 144','Greater Noida','Indirapuram']
customers=[dict(customer_id=c,name=f'{a} {b}',locality=rng.choice(areas),loyalty_tier=rng.choice(['Regular','Silver','Gold'])) for c,(a,b) in zip(cids,rng.sample([(a,b) for a in first for b in last],50))]
menu={'Beverages':[('Masala Chai',80),('Cold Coffee',160),('Cappuccino',150),('Espresso',110),('Iced Tea',130),('Hot Chocolate',175),('Lemon Soda',100),('Americano',125)],'Snacks':[('Veg Sandwich',140),('Paneer Sandwich',180),('French Fries',120),('Garlic Bread',145),('Veg Momos',130),('Paneer Roll',165),('Samosa Platter',95),('Corn Cheese Toast',155)],'Meals':[('White Sauce Pasta',240),('Arrabbiata Pasta',220),('Margherita Pizza',260),('Farmhouse Pizza',310),('Veg Burger',160),('Paneer Burger',205),('Chole Kulche',175),('Veg Noodles',190)],'Desserts':[('Chocolate Brownie',145),('Vanilla Ice Cream',95),('Chocolate Muffin',115),('Waffle',220),('Cheesecake',250),('Gulab Jamun',85)]}
products=[dict(product_id=p,product_name=n,category=c,price_inr=v,active=True) for p,(c,n,v) in zip(pids,[(c,n,v) for c,m in menu.items() for n,v in m])]
orders=[];items=[]
for j,o in enumerate(oids):
    dt=date(2026,11,1)+timedelta(days=rng.randrange(30))
    channel=rng.choice(['Dine-in','Takeaway'])
    order=dict(order_id=o,customer_id=cids[j] if j<50 else rng.choice(cids),order_date={'$date':dt.isoformat()+'T00:00:00Z'},channel=channel,payment={'method':rng.choice(['UPI','Cash','Card']),'status':'Paid'})
    if j%8==0: order['note']='No cutlery' if channel=='Takeaway' else 'Table service'
    orders.append(order)
    for k,p in enumerate(rng.sample(products,2)):
        q=rng.randint(1,4)
        items.append(dict(item_id=iids[2*j+k],order_id=o,product_id=p['product_id'],quantity=q,unit_price_inr=p['price_inr'],line_total_inr=q*p['price_inr']))
base={'customers':customers,'products':products,'orders':orders,'order_items':items}
raw=copy.deepcopy(base)
raw['customers'][0]['loyalty_tier']=' regular ' if customers[0]['loyalty_tier']=='Regular' else ' '+customers[0]['loyalty_tier'].lower()+' '
raw['customers'].append(copy.deepcopy(raw['customers'][1]))
raw['customers'].append(dict(customer_id='C99999',name='',locality='Noida Sector 62',loyalty_tier='Regular'))
raw['products'][0]['price_inr']=str(raw['products'][0]['price_inr'])
raw['products'][1]['category']='bevrages'
raw['products'].append(copy.deepcopy(raw['products'][2]))
raw['products'].append(dict(product_id='P99999',product_name='Invalid price sample',category='Snacks',price_inr=-50,active=True))
raw['orders'][0]['order_date']=datetime.strptime(orders[0]['order_date']['$date'][:10],'%Y-%m-%d').strftime('%d/%m/%Y')
raw['orders'][1]['payment']['method']=orders[1]['payment']['method'].lower()
raw['orders'].append(copy.deepcopy(raw['orders'][2]))
bad=copy.deepcopy(raw['orders'][3]);bad.update(order_id='O99999',customer_id='C00000');raw['orders'].append(bad)
raw['order_items'][0]['quantity']=str(raw['order_items'][0]['quantity'])
raw['order_items'].append(copy.deepcopy(raw['order_items'][1]))
bad=copy.deepcopy(raw['order_items'][2]);bad.update(item_id='I99998',product_id='P00000');raw['order_items'].append(bad)
bad=copy.deepcopy(raw['order_items'][3]);bad.update(item_id='I99999',quantity=0,line_total_inr=0);raw['order_items'].append(bad)
for c,rows in raw.items():save(f'raw/{c}.json',rows)
clean={}; log=[]; rejects=[]
keys={'customers':'customer_id','products':'product_id','orders':'order_id','order_items':'item_id'}
def record(c,id,field,before,after,reason,action):
    log.append(dict(collection=c,record_id=id,field=field,before=json.dumps(before),after=json.dumps(after),issue=reason,action=action))
for c,rows in raw.items():
    out=[]; seen=set()
    for src in rows:
        r=copy.deepcopy(src); id=r[keys[c]]
        def fix(field,new,why):
            old=r[field]
            if old!=new:
                record(c,id,field,old,new,why,'Corrected');r[field]=new
        def reject(why):
            record(c,id,'document',r,None,why,'Removed');rejects.append(dict(collection=c,reason=why,document=src))
        if id in seen: reject('Duplicate identifier');continue
        seen.add(id)
        if c=='customers':
            if not r.get('name','').strip():reject('Missing required name');continue
            fix('loyalty_tier',r['loyalty_tier'].strip().title(),'Inconsistent category formatting')
        elif c=='products':
            fix('price_inr',int(r['price_inr']),'Numeric string')
            fix('category',{'bevrages':'Beverages'}.get(r['category'],r['category']),'Category spelling variant')
            if r['price_inr']<=0:reject('Price outside valid range');continue
        elif c=='orders':
            if r['customer_id'] not in {x['customer_id'] for x in clean['customers']}:reject('Broken customer reference');continue
            if isinstance(r['order_date'],str):
                fix('order_date',{'$date':datetime.strptime(r['order_date'],'%d/%m/%Y').strftime('%Y-%m-%dT00:00:00Z')},'Inconsistent date representation')
            m=r['payment']['method']; new={'upi':'UPI','cash':'Cash','card':'Card'}[m.lower()]
            if m!=new:record(c,id,'payment.method',m,new,'Inconsistent payment label','Corrected');r['payment']['method']=new
        else:
            if r['product_id'] not in {x['product_id'] for x in clean['products']} or r['order_id'] not in {x['order_id'] for x in clean['orders']}:reject('Broken order or product reference');continue
            fix('quantity',int(r['quantity']),'Numeric string')
            if not 1<=r['quantity']<=4:reject('Quantity outside valid range');continue
        out.append(r)
    clean[c]=out;save(f'cleaned/{c}.json',out)
save('../documentation/evidence/rejected_records.json',rejects)
with (ROOT/'../documentation/evidence/cleaning_log.csv').open('w',newline='',encoding='utf-8') as f:
    w=csv.DictWriter(f,fieldnames=list(log[0]));w.writeheader();w.writerows(log)
assert clean==base
for c,rows in clean.items():
    assert len({r[keys[c]] for r in rows})==len(rows)
assert all(r['loyalty_tier'] in ['Regular','Silver','Gold'] and r['name'] and r['locality'] for r in clean['customers'])
assert all(type(r['price_inr']) is int and 0<r['price_inr']<=500 and r['category'] in menu and type(r['active']) is bool for r in clean['products'])
assert all(r['customer_id'] in cids and '2026-11-01'<=r['order_date']['$date'][:10]<='2026-11-30' and r['channel'] in ['Dine-in','Takeaway'] and r['payment']['method'] in ['UPI','Cash','Card'] and r['payment']['status']=='Paid' for r in clean['orders'])
assert all(r['order_id'] in oids and r['product_id'] in pids and type(r['quantity']) is int and 1<=r['quantity']<=4 and r['unit_price_inr']==next(p['price_inr'] for p in products if p['product_id']==r['product_id']) and r['line_total_inr']==r['quantity']*r['unit_price_inr'] for r in clean['order_items'])
assert set(Counter(r['order_id'] for r in clean['order_items']).values())=={2}
summary={c:{'raw':len(raw[c]),'removed':sum(r['collection']==c and r['action']=='Removed' for r in log),'corrected':sum(r['collection']==c and r['action']=='Corrected' for r in log),'cleaned':len(clean[c])} for c in clean}
save('../documentation/evidence/validation_summary.json',{'collections':summary,'checks':'PASS: unique IDs; required fields; category labels; dates; numeric types; ranges; references; two items per order; line totals and prices','optional_note_missing':sum('note' not in r for r in orders),'source':'Python validation of cleaned JSON, not MongoDB execution'})
print(summary)
