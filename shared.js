const endpoint='https://yxppxxgtiemanmmffzxr.supabase.co/rest/v1/rpc/'
const key='sb_publishable_66qPFARdU-pgZyvMDg1w6g_VjnW3pIH'
const codes=new Map()
async function rpc(name,args){
  const res=await fetch(endpoint+name,{method:'POST',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(args)})
  if(!res.ok)throw Error('Request failed '+res.status)
  return res.json()
}
export async function request(lab,method='GET',id='',payload){
  if(method==='GET'){
    const all=[]
    for(let i=0;;i+=100){
      const data=await rpc('lab_list',{p_lab:lab,p_offset:i})
      for(const row of data)row.owner.mine=codes.has(row.sharedId)
      all.push(...data)
      if(data.length<100)return all
    }
  }
  const args={p_lab:lab,p_action:method,p_id:id||null,p_code:codes.get(id)}
  if(method==='POST')Object.assign(args,{p_name:payload.name,p_ein:payload.ein,p_data:payload.data,p_code:payload.code})
  if(method==='PUT')args.p_data=payload
  if(method==='DELETE'){
    const code=await dialog(true)
    if(!code)return false
    args.p_code=code
  }
  const row=await rpc('lab_write',args)
  if(method==='POST'){codes.set(row.sharedId,payload.code);row.owner.mine=true}
  if(method==='DELETE')codes.delete(id)
  return row
}
export function identity(){return dialog(false)}
function dialog(remove){
  return new Promise(resolve=>{
    const d=document.createElement('dialog')
    d.style.cssText='margin:auto;padding:24px;border:1px solid #ddd;border-radius:16px;width:min(455px,92vw);box-sizing:border-box;color:#241340;background:white'
    const code=Array.from(crypto.getRandomValues(new Uint8Array(20)),v=>v.toString(16).padStart(2,'0')).join('')
    d.innerHTML='<form style="display:grid;gap:12px"><h2 id="action-title">'+(remove?'Delete this idea?':'Share your idea')+'</h2>'+
      (remove?'<p>This will remove the idea and its EIN for everyone. Enter the private code you saved when submitting.</p><label>Deletion code<input name="secret" type="password" autocomplete="off" required></label>':
      '<p>Your name, submission date, idea and notes will be public. Keep private details out of the idea text. Only the project owner can look up your EIN.</p><label>Full name<input name="author" required maxlength="100"></label><label>EIN (private)<input type="password" name="ein" required maxlength="64" autocomplete="off"></label><label>Private deletion code<input readonly name="token" style="font-family:monospace" value="'+code+'"></label><button type="button" id="copy">Copy code</button><small>Keep this code safe. Anyone with it can delete this idea. It cannot be recovered.</small><label><input type="checkbox" required> I saved my deletion code.</label>')+
      '<div role="alert"></div><button type="submit">'+(remove?'Delete for everyone':'Save and share')+'</button><button type="button" id="cancel">Cancel</button></form>'
    d.setAttribute('aria-labelledby','action-title')
    document.body.append(d)
    for(const el of d.querySelectorAll('input:not([type=checkbox]),button'))el.style.cssText+=';display:block;width:100%;box-sizing:border-box;border-radius:8px;padding:10px;border:1px solid #796a91;color:#30105f;background:white'
    d.querySelector('[type=submit]').style.cssText+=';background:#5514b4;color:white'
    d.querySelector('#cancel').onclick=()=>d.close()
    if(!remove)d.querySelector('#copy').onclick=async e=>{
      const btn=e.currentTarget
      try{await navigator.clipboard.writeText(code);btn.textContent='Copied'}
      catch{d.querySelector('[name=token]').select();btn.textContent='Copy the selected text'}
    }
    d.onclose=()=>{d.remove();resolve(null)}
    d.querySelector('form').onsubmit=e=>{
      e.preventDefault()
      const f=new FormData(e.target)
      const name=f.get('author')?.trim(),ein=f.get('ein')?.trim(),secret=f.get('secret')?.trim().toLowerCase()
      if(remove?!/^[a-f0-9]{40}$/.test(secret):!name||!ein){
        d.querySelector('[role=alert]').textContent=remove?'Enter the full 40-character deletion code.':'Enter both your name and EIN.'
        return
      }
      resolve(remove?secret:{name,ein,code});d.close()
    }
    d.showModal()
  })
}
export function unpack(row){return {...row.data,id:row.sharedId,owner:row.owner}}
