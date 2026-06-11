import InvestorPreference from "../models/InvestorPreference.js";

export const createPreference =
async (req,res)=>{

try{

const preference=
await InvestorPreference.findOneAndUpdate(
{
investor:req.user.id
},
{
...req.body,
investor:req.user.id
},
{
upsert:true,
new:true
}
);

res.status(200).json({
success:true,
preference
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}
};