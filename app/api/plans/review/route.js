import {rpc,hash,cookie} from '../access';
import {readManagementPages} from '../../management/read-pages';
export const maxDuration=60;
export async function POST(req){try{
 const b=await req.json();
 const {r}=await rpc('van_v2_review_external',{p_token_hash:hash(cookie(req)),p_facility_key:b.facility_key,p_response_id:b.response_id||null});
 if(!r.ok)return Response.json({error:'담당병원 확인 권한이 없습니다.'},{status:401});
 const clinic=(await readManagementPages()).find(c=>c.facility_key===b.facility_key);
 if(!clinic)return Response.json({error:'병원을 찾을 수 없습니다.'},{status:404});
 const result=await rpc('van_v2_dashboard',{});
 if(!result.r.ok||!Array.isArray(result.d))throw Error('read failed');
 const responses=result.d.filter(s=>s.survey_details?.facility_key?s.survey_details.facility_key===clinic.facility_key:s.dentist_name===clinic.facility_name&&s.region===clinic.region&&s.district===clinic.district).slice(0,10).map(s=>({id:s.id,created_at:s.created_at,review_required:s.survey_details?.review_required,draft:s.survey_details?.draft}));
 return Response.json(responses,{headers:{'Cache-Control':'no-store'}});
 }catch{return Response.json({error:'응답 조회 실패'},{status:502})}}
