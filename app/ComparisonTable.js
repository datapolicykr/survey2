'use client';
import {deviceNames,amount} from './survey-costs';
const fmt=v=>amount(v).toLocaleString('ko-KR');
export default function ComparisonTable({s,c,change}){
 const contract=(key,value)=>change({...s,contract:{...s.contract,[key]:value}});
 const proposal=(key,value)=>change({...s,proposal:{...s.proposal,[key]:value}});
 const text=(key)=><input aria-label={'비교 현재 '+key} value={s.contract[key]||''} onChange={e=>contract(key,e.target.value)}/>;
 const os=(key,fallback)=><input aria-label={'제안 '+key} value={s.proposal?.[key]??fallback} onChange={e=>proposal(key,e.target.value)}/>;
 const money=(key,value)=><label className="comparison-money"><input aria-label={'비교 '+key+' 3년 비용'} inputMode="numeric" value={fmt(value)} onChange={e=>change({...s,overrides:{...s.overrides,[key]:amount(e.target.value)}})}/><small>원/3년</small></label>;
 const devices=Object.entries(s.devices).filter(([,d])=>d.use).map(([key,d])=>key==='etc'?(d.name||'기타'):deviceNames[key]).join(', ')||'사용기기 미확인';
 const groups=[
  ['사용성',[
   ['단말기 이용',devices,'동일하게 제공','선택한 기기 기준'],
   ['승인·정산','일상업무','동일하게 제공',''],
   ['PMS 연동',s.pms||'PMS 미입력',c.pms?'PMS 연동 서비스 제공':'PMS 여부·종류에 따른 이용 상담','연동 가능 범위 확인']]],
  ['기본비용',[
   ['기기비',money('gear',c.gear),money('osGear',c.osGear),'선택한 기기 합계'],
   ['관리비',money('manage',c.manage),money('osManage',c.osManage),''],
   ['연동비',money('pms',c.pms),money('osPms',c.osPms),'원클릭 기준'],
   ['소모품',money('paper',c.paper),money('osPaper',c.osPaper),'용지 비용'],
   ['기타',money('etc',c.etc),money('osEtc',c.osEtc),'기타 기기·관리'],
   ['총비용',money('total',c.total),fmt(c.osTotal)+'원/3년','3년 합계']]],
  ['사용조건',[
   ['약정기간',text('term'),os('term','3년'),''],
   ['의무사용건수/월',text('usage'),os('usage','400건/월'),''],
   ['대응채널',s.support.inquiry||'미확인','전화, 영업사원, 웹 플랫폼',''],
   ['방문점검',s.support.visit||'미확인',os('visit','영업사원 수시 방문'),''],
   ['고장수리',s.support.repair||'미확인','임대시 무료','구매시 조건 별도 확인'],
   ['중도해지 위약금',text('cancel'),os('cancel','할부잔금'),''],
   ['VAN / 대리점',`${s.contract.van||'미확인'} / ${s.contract.agency||'미확인'}`,<>{os('van','협의 예정')}{os('agency','오스템')}</>,''],
   ['약정만료',s.contract.expiryUnknown?'모름':s.contract.expired?'만료 지남':s.contract.expiry||'미확인','신규 계약일부터 3년','']]],
  ['특별지원',[
   ['현금지원','확인 필요','별도 현금지원 없음','기본비용 차이 확인'],
   ['타서비스',s.improvement||'별도 요청 없음','상담 후 협의','합법적 범위에서만']]]
 ];
 return <section className="full-comparison" aria-label="전체 비교표">{groups.map(([title,rows])=><section key={title}><h2>{title}</h2><table><colgroup><col style={{width:'19%'}}/><col style={{width:'29%'}}/><col style={{width:'32%'}}/><col style={{width:'20%'}}/></colgroup><thead><tr><th>항목</th><th>현재 사용</th><th>오스템</th><th>비고</th></tr></thead><tbody>{rows.map(([label,current,offered,note])=><tr key={label}><th>{label}</th><td>{current}</td><td className="os-offer">{offered}</td><td className="comparison-note">{note}</td></tr>)}</tbody></table></section>)}</section>
}
