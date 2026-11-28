(() => {
const URL="https://pjrturqykjvplyrbvjte.supabase.co",KEY="sb_publishable_-M4jYj9CgTglX-IPOCfT-w_tedDSZFF",db=window.supabase.createClient(URL,KEY);
const $=id=>document.getElementById(id);let step=0;const steps=[...document.querySelectorAll(".step")];
const challenges=["Preparing diet plans takes too much time","Client follow-ups and reminders are difficult","Tracking weight and progress is difficult","Maintaining Indian food nutrition data is difficult","Managing appointments and payments","Managing client records and communication"];
const features=["AI Diet Plan Generator","Indian Food Nutrition Database","BMI / BMR / Calorie Calculator","Client Management Dashboard","Weight Loss / Gain Tracking","Follow-up Reminders","WhatsApp Integration","PDF Diet Plans","Online Consultation Booking","Payment & Subscription Management","Dietitian Branding / Own Logo","Multiple Staff Accounts","Client Mobile Portal"];
$("challenges").innerHTML=challenges.map((x,i)=>'<label class="choice"><input type="checkbox" name="challenge" value="'+x.replace(/"/g,'&quot;')+'"> '+x+'</label>').join("");
$("features").innerHTML=features.map((x,i)=>'<div class="feature-item"><strong>'+x+'</strong><select data-feature="'+x.replace(/"/g,'&quot;')+'"><option value="">Choose priority</option><option>Must Have</option><option>Useful</option><option>Not Required</option></select></div>').join("");
function render(){steps.forEach((el,i)=>el.classList.toggle("hidden",i!==step));$("back").disabled=step===0;$("next").textContent=step===steps.length-1?"Submit survey":"Continue";$("step-label").textContent="Section "+(step+1)+" of "+steps.length;$("progress-bar").style.width=((step+1)/steps.length*100)+"%";$("feedback").textContent="";}
$("back").onclick=()=>{if(step>0){step--;render();}};
$("next").onclick=async()=>{if(step===0){for(const id of ["name","email"]){if(!$(id).reportValidity())return;}}if(step<steps.length-1){step++;render();return;}
const button=$("next");button.disabled=true;button.textContent="Submitting…";$("feedback").textContent="";
const survey=await db.from("surveys").select("id").eq("slug","dietitian-survey").eq("status","published").single();
if(survey.error){$("feedback").textContent="Survey is temporarily unavailable. Please try again later.";button.disabled=false;button.textContent="Submit survey";return;}
const answers={practice:$("practice").value,experience:$("experience").value,active_clients:$("clients").value,challenges:[...document.querySelectorAll('[name="challenge"]:checked')].map(x=>x.value),current_tools:$("tools").value,biggest_challenge:$("pain").value,feature_priorities:Object.fromEntries([...document.querySelectorAll("[data-feature]")].map(x=>[x.dataset.feature,x.value]).filter(x=>x[1])),missing_features:$("otherfeatures").value,monthly_price_range:$("price").value,preferred_plan:$("plan").value,billing_preference:$("billing").value,free_trial:$("trial").value,pilot_interest:$("pilot").value,final_suggestions:$("suggestions").value};
const {error}=await db.from("survey_responses").insert({survey_id:survey.data.id,respondent_name:$("name").value.trim(),respondent_email:$("email").value.trim(),respondent_phone:$("phone").value.trim()||null,answers,consent_to_follow_up:$("consent").checked});
if(error){$("feedback").textContent="We could not submit your response. Please check your connection and try again.";button.disabled=false;button.textContent="Submit survey";return;}
$("survey-card").classList.add("hidden");$("success").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});};
render();
})();