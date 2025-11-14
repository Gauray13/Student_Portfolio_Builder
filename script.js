function goToForm(tpl) {
  window.location.href = `${tpl}-form.html`;
}
function goBack() {
  window.history.back();
}
function goHome() {
  window.location.href = "index.html";
}

// 🟢 Handle all forms
document.addEventListener("submit", function (e) {
  e.preventDefault();
  const formId = e.target.id;

  const formData = {};
  Array.from(e.target.elements).forEach(el => {
    if (el.id && el.type !== "file" && el.value.trim() !== "") {
      formData[el.id] = el.value.trim();
    }
  });

  const photoInput = e.target.querySelector('input[type="file"]');
  if (photoInput && photoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      formData.photo = reader.result;
      saveAndRedirect(formId, formData);
    };
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    saveAndRedirect(formId, formData);
  }
});

function saveAndRedirect(formId, data) {
  localStorage.setItem(formId, JSON.stringify(data));
  const tpl = formId.replace("Form", "");
  window.location.href = `${tpl}-view.html`;
}

// Helper functions for formatting
function nl2ul(text) {
  if (!text) return "";
  const items = text.split('\n').filter(item => item.trim() !== '');
  if (items.length === 0) return "";
  return `<ul style="margin: 5px 0; padding-left: 20px;">${items.map(item => `<li style="margin: 2px 0;">${item.trim()}</li>`).join('')}</ul>`;
}

function nl2p(text) {
  if (!text) return "";
  return text
    .split('\n\n')
    .map(block => `<p style="margin: 8px 0; line-height: 1.4;">${block.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function escapeHTML(str) {
  return (str || "").replace(/[&<>"']/g, s => (
    { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[s]
  ));
}

// 🧾 Resume Builder - WITH PDF FIXES
window.addEventListener("DOMContentLoaded", () => {
  const output = document.getElementById("resumeOutput");
  if (!output) return;

  const tpl = window.location.pathname.split("/").pop().replace("-view.html", "");
  const data = JSON.parse(localStorage.getItem(`${tpl}Form`) || "{}");
  const imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #374151; margin: 10px auto 16px;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #374151; margin: 10px auto 16px;" />`;

  let html = "";

  switch (tpl) {
    // 🟥 Template 1: Dark sidebar (PDF FIXED)
    case "template1":
      html = `
        <div class="template1 resume" style="display: flex; min-height: 297mm; font-family: Arial, sans-serif;">
          <div class="left" style="width: 33%; background: #1f2937; color: #fff; padding: 22px; text-align: center;">
            ${imgTag}
            <div class="name" style="font-size: 24px; font-weight: bold; margin: 10px 0;">${data.t1_name || "Your Name"}</div>
            ${data.t1_title ? `<div class="title" style="color: #9ca3af; margin-bottom: 15px;">${escapeHTML(data.t1_title)}</div>` : ""}
            
            ${data.t1_about ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid #374151; font-size: 18px;">About Me</h3>
              <p style="font-size: 14px; line-height: 1.45; text-align: left;">${escapeHTML(data.t1_about)}</p>
            ` : ""}
            
            <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid #374151; font-size: 18px;">Contact</h3>
            <p style="font-size: 14px; line-height: 1.6;">
              ${escapeHTML(data.t1_email || "")}<br>
              ${escapeHTML(data.t1_phone || "")}<br>
              ${escapeHTML(data.t1_address || "")}
              ${data.t1_website ? `<br>${escapeHTML(data.t1_website)}` : ""}
              ${data.t1_linkedin ? `<br>${escapeHTML(data.t1_linkedin)}` : ""}
            </p>
            
            ${data.t1_skills ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid #374151; font-size: 18px;">Skills</h3>
              ${nl2ul(data.t1_skills)}
            ` : ""}
            
            ${data.t1_languages ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid #374151; font-size: 18px;">Languages</h3>
              ${nl2ul(data.t1_languages)}
            ` : ""}
          </div>
          
          <div class="right" style="width: 67%; padding: 28px;">
            ${data.t1_education ? `
              <section style="margin-top: 20px;">
                <h2 class="sec" style="font-size: 20px; margin: 10px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;">Education</h2>
                ${nl2p(data.t1_education)}
              </section>
            ` : ""}
            
            ${data.t1_experience ? `
              <section style="margin-top: 20px;">
                <h2 class="sec" style="font-size: 20px; margin: 10px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;">Experience</h2>
                ${nl2p(data.t1_experience)}
              </section>
            ` : ""}
          </div>
        </div>`;
      break;

    // 🟦 Template 2: Blue sidebar (PDF FIXED)
    case "template2":
      const t2_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #1e3a8a; margin: 10px auto 16px;" />` : 
        `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #1e3a8a; margin: 10px auto 16px;" />`;
      
      html = `
        <div class="template2 resume" style="display: flex; min-height: 297mm; border: 1px solid #dbeafe; font-family: Arial, sans-serif;">
          <div class="left" style="width: 33%; background: #0f3a6a; color: #fff; padding: 24px; text-align: center;">
            ${t2_imgTag}
            <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.25); font-size: 18px;">Contact</h3>
            <p style="font-size: 14px; line-height: 1.6;">
              ${escapeHTML(data.t2_email || "")}<br>
              ${escapeHTML(data.t2_phone || "")}<br>
              ${escapeHTML(data.t2_address || "")}
              ${data.t2_website ? `<br>${escapeHTML(data.t2_website)}` : ""}
              ${data.t2_linkedin ? `<br>${escapeHTML(data.t2_linkedin)}` : ""}
            </p>
            
            ${data.t2_education ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.25); font-size: 18px;">Education</h3>
              ${nl2p(data.t2_education)}
            ` : ""}
            
            ${data.t2_skills ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.25); font-size: 18px;">Skills</h3>
              ${nl2ul(data.t2_skills)}
            ` : ""}
            
            ${data.t2_languages ? `
              <h3 style="margin-top: 25px; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.25); font-size: 18px;">Languages</h3>
              ${nl2ul(data.t2_languages)}
            ` : ""}
          </div>
          
          <div class="right" style="width: 67%; padding: 28px;">
            <div class="name" style="font-size: 30px; color: #0f3a6a; font-weight: bold;">${data.t2_name || "Your Name"}</div>
            ${data.t2_title ? `<div class="title" style="color: #2563eb; margin-bottom: 15px;">${escapeHTML(data.t2_title)}</div>` : ""}
            
            ${data.t2_about ? `
              <section style="margin-top: 20px;">
                <h2 class="sec" style="font-size: 20px; margin: 10px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;">Profile</h2>
                ${nl2p(data.t2_about)}
              </section>
            ` : ""}
            
            ${data.t2_experience ? `
              <section style="margin-top: 20px;">
                <h2 class="sec" style="font-size: 20px; margin: 10px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;">Work Experience</h2>
                ${nl2p(data.t2_experience)}
              </section>
            ` : ""}
            
            ${data.t2_references ? `
              <section style="margin-top: 20px;">
                <h2 class="sec" style="font-size: 20px; margin: 10px 0 8px; padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;">References</h2>
                ${nl2p(data.t2_references)}
              </section>
            ` : ""}
          </div>
        </div>`;
      break;

    // 🟢 Template 3: Modern Green (PDF FIXED)
    case "template3":
      const t3_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid white;" />` : 
        `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid white;" />`;
      
      html = `
        <div class="template3 resume" style="min-height: 297mm; background: #fff; font-family: Arial, sans-serif;">
          <div class="header" style="background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; padding: 30px;">
            <div class="header-content" style="display: flex; align-items: center; gap: 25px;">
              ${t3_imgTag}
              <div class="header-text" style="flex: 1;">
                <div class="name" style="font-size: 32px; font-weight: bold; margin-bottom: 5px;">${data.t3_name || "Your Name"}</div>
                ${data.t3_title ? `<div class="title" style="font-size: 18px; opacity: 0.9;">${escapeHTML(data.t3_title)}</div>` : ""}
              </div>
            </div>
          </div>
          <div class="content-split" style="display: flex; min-height: calc(297mm - 180px);">
            <div class="left" style="width: 35%; background: #f0fdf4; padding: 25px;">
              ${data.t3_summary ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Professional Summary</h3>
                  <p style="font-size: 14px; line-height: 1.5; color: #374151;">${escapeHTML(data.t3_summary)}</p>
                </section>
              ` : ""}
              
              <section style="margin-bottom: 20px;">
                <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Contact</h3>
                <p style="font-size: 14px; line-height: 1.5; color: #374151;">
                  <strong>Email:</strong> ${escapeHTML(data.t3_email || "")}<br>
                  <strong>Phone:</strong> ${escapeHTML(data.t3_phone || "")}<br>
                  ${data.t3_address ? `<strong>Address:</strong> ${escapeHTML(data.t3_address)}<br>` : ""}
                  ${data.t3_website ? `<strong>Website:</strong> ${escapeHTML(data.t3_website)}<br>` : ""}
                  ${data.t3_linkedin ? `<strong>LinkedIn:</strong> ${escapeHTML(data.t3_linkedin)}<br>` : ""}
                  ${data.t3_github ? `<strong>GitHub:</strong> ${escapeHTML(data.t3_github)}` : ""}
                </p>
              </section>
              
              ${data.t3_skills ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Skills</h3>
                  ${nl2ul(data.t3_skills)}
                </section>
              ` : ""}
              
              ${data.t3_languages ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Languages</h3>
                  ${nl2ul(data.t3_languages)}
                </section>
              ` : ""}
              
              ${data.t3_certifications ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Certifications</h3>
                  ${nl2ul(data.t3_certifications)}
                </section>
              ` : ""}
            </div>
            
            <div class="right" style="width: 65%; padding: 25px;">
              ${data.t3_experience ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Work Experience</h3>
                  ${nl2p(data.t3_experience)}
                </section>
              ` : ""}
              
              ${data.t3_education ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Education</h3>
                  ${nl2p(data.t3_education)}
                </section>
              ` : ""}
              
              ${data.t3_projects ? `
                <section style="margin-bottom: 20px;">
                  <h3 style="color: #065f46; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #10b981; font-size: 18px;">Projects</h3>
                  ${nl2p(data.t3_projects)}
                </section>
              ` : ""}
            </div>
          </div>
        </div>`;
      break;

    // 🟣 Template 4: Elegant Purple (PDF FIXED)
    case "template4":
      const t4_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 130px; height: 130px; border-radius: 50%; object-fit: cover; border: 5px solid #c084fc; margin: 0 auto 15px;" />` : 
        `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 130px; height: 130px; border-radius: 50%; object-fit: cover; border: 5px solid #c084fc; margin: 0 auto 15px;" />`;
      
      html = `
        <div class="template4 resume" style="display: flex; min-height: 297mm; background: #fff; font-family: Arial, sans-serif;">
          <div class="left" style="width: 40%; background: linear-gradient(180deg, #7e22ce 0%, #6b21a8 100%); color: white; padding: 30px;">
            <div class="profile-section" style="text-align: center; margin-bottom: 25px;">
              ${t4_imgTag}
              <div class="name" style="font-size: 26px; font-weight: bold; margin-bottom: 5px;">${data.t4_name || "Your Name"}</div>
              ${data.t4_title ? `<div class="title" style="font-size: 16px; opacity: 0.9;">${escapeHTML(data.t4_title)}</div>` : ""}
            </div>
            
            ${data.t4_objective ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #c084fc; font-size: 18px; color: #f0abfc;">Career Objective</h3>
                <p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;">${escapeHTML(data.t4_objective)}</p>
              </section>
            ` : ""}
            
            <section style="margin-bottom: 25px;">
              <h3 style="margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #c084fc; font-size: 18px; color: #f0abfc;">Contact Info</h3>
              <p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;"><span style="margin-right: 8px;">📧</span> ${escapeHTML(data.t4_email || "")}</p>
              <p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;"><span style="margin-right: 8px;">📱</span> ${escapeHTML(data.t4_phone || "")}</p>
              ${data.t4_address ? `<p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;"><span style="margin-right: 8px;">📍</span> ${escapeHTML(data.t4_address)}</p>` : ""}
              ${data.t4_website ? `<p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;"><span style="margin-right: 8px;">🌐</span> ${escapeHTML(data.t4_website)}</p>` : ""}
              ${data.t4_linkedin ? `<p style="font-size: 14px; line-height: 1.5; margin-bottom: 8px;"><span style="margin-right: 8px;">💼</span> ${escapeHTML(data.t4_linkedin)}</p>` : ""}
            </section>
            
            ${data.t4_skills ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #c084fc; font-size: 18px; color: #f0abfc;">Skills</h3>
                ${nl2ul(data.t4_skills)}
              </section>
            ` : ""}
            
            ${data.t4_languages ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #c084fc; font-size: 18px; color: #f0abfc;">Languages</h3>
                ${nl2ul(data.t4_languages)}
              </section>
            ` : ""}
            
            ${data.t4_hobbies ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #c084fc; font-size: 18px; color: #f0abfc;">Hobbies</h3>
                ${nl2ul(data.t4_hobbies)}
              </section>
            ` : ""}
          </div>
          
          <div class="right" style="width: 60%; padding: 30px; background: #faf5ff;">
            ${data.t4_experience ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 6px; border-bottom: 2px solid #7e22ce; font-size: 18px; color: #7e22ce;">Professional Experience</h3>
                ${nl2p(data.t4_experience)}
              </section>
            ` : ""}
            
            ${data.t4_education ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 6px; border-bottom: 2px solid #7e22ce; font-size: 18px; color: #7e22ce;">Education</h3>
                ${nl2p(data.t4_education)}
              </section>
            ` : ""}
            
            ${data.t4_achievements ? `
              <section style="margin-bottom: 25px;">
                <h3 style="margin: 0 0 12px; padding-bottom: 6px; border-bottom: 2px solid #7e22ce; font-size: 18px; color: #7e22ce;">Achievements</h3>
                ${nl2ul(data.t4_achievements)}
              </section>
            ` : ""}
          </div>
        </div>`;
      break;

      // 🟠 Template 5: Professional Orange
case "template5":
  const t5_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 130px; height: 130px; border-radius: 50%; object-fit: cover; border: 5px solid #fdba74; margin: 0 auto 15px; display: block;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 130px; height: 130px; border-radius: 50%; object-fit: cover; border: 5px solid #fdba74; margin: 0 auto 15px; display: block;" />`;
  
  html = `
    <div class="template5 resume" style="display: flex; min-height: 297mm; font-family: Arial, sans-serif; background: white;">
      <div class="left" style="width: 35%; background: linear-gradient(180deg, #ea580c 0%, #c2410c 100%); color: white; padding: 25px;">
        <div class="profile-section" style="text-align: center; margin-bottom: 25px;">
          ${t5_imgTag}
          <div class="name" style="font-size: 26px; font-weight: bold; margin-bottom: 5px;">${data.t5_name || "Your Name"}</div>
          ${data.t5_title ? `<div class="title" style="font-size: 16px; opacity: 0.9;">${escapeHTML(data.t5_title)}</div>` : ""}
        </div>
        
        ${data.t5_summary ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 1px solid #fdba74; padding-bottom: 8px; margin: 0 0 12px 0; font-size: 18px; color: #fed7aa;">Professional Summary</h3>
            <p style="font-size: 14px; line-height: 1.5; margin: 0;">${escapeHTML(data.t5_summary)}</p>
          </section>
        ` : ""}
        
        <section style="margin: 25px 0;">
          <h3 style="border-bottom: 1px solid #fdba74; padding-bottom: 8px; margin: 0 0 12px 0; font-size: 18px; color: #fed7aa;">Contact</h3>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">📧 ${escapeHTML(data.t5_email || "")}</p>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">📱 ${escapeHTML(data.t5_phone || "")}</p>
          ${data.t5_address ? `<p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">📍 ${escapeHTML(data.t5_address)}</p>` : ""}
          ${data.t5_linkedin ? `<p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">💼 ${escapeHTML(data.t5_linkedin)}</p>` : ""}
        </section>
        
        ${data.t5_skills ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 1px solid #fdba74; padding-bottom: 8px; margin: 0 0 12px 0; font-size: 18px; color: #fed7aa;">Skills</h3>
            ${nl2ul(data.t5_skills)}
          </section>
        ` : ""}
        
        ${data.t5_languages ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 1px solid #fdba74; padding-bottom: 8px; margin: 0 0 12px 0; font-size: 18px; color: #fed7aa;">Languages</h3>
            ${nl2ul(data.t5_languages)}
          </section>
        ` : ""}
      </div>
      
      <div class="right" style="width: 65%; padding: 30px; background: #fffbeb;">
        ${data.t5_experience ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #ea580c; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 18px; color: #ea580c;">Work Experience</h3>
            ${nl2p(data.t5_experience)}
          </section>
        ` : ""}
        
        ${data.t5_education ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #ea580c; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 18px; color: #ea580c;">Education</h3>
            ${nl2p(data.t5_education)}
          </section>
        ` : ""}
        
        ${data.t5_projects ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #ea580c; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 18px; color: #ea580c;">Projects</h3>
            ${nl2p(data.t5_projects)}
          </section>
        ` : ""}
      </div>
    </div>`;
  break;

// 🔵 Template 6: Creative Teal
case "template6":
  const t6_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 4px solid white;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 4px solid white;" />`;
  
  html = `
    <div class="template6 resume" style="min-height: 297mm; font-family: Arial, sans-serif; background: white;">
      <div class="header" style="background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%); color: white; padding: 25px; text-align: center;">
        <div class="header-content" style="display: flex; align-items: center; justify-content: center; gap: 20px;">
          ${t6_imgTag}
          <div>
            <div class="name" style="font-size: 28px; font-weight: bold; margin-bottom: 5px;">${data.t6_name || "Your Name"}</div>
            ${data.t6_title ? `<div class="title" style="font-size: 16px; opacity: 0.9;">${escapeHTML(data.t6_title)}</div>` : ""}
          </div>
        </div>
      </div>
      <div class="content-columns" style="display: grid; grid-template-columns: 1fr 1fr; min-height: calc(297mm - 180px);">
        <div class="column" style="padding: 25px; background: #f0fdfa;">
          ${data.t6_summary ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Summary</h3>
              <p style="font-size: 14px; line-height: 1.5; color: #374151;">${escapeHTML(data.t6_summary)}</p>
            </section>
          ` : ""}
          
          <section style="margin: 20px 0;">
            <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Contact</h3>
            <p style="font-size: 14px; line-height: 1.5; color: #374151;">
              <strong>Email:</strong> ${escapeHTML(data.t6_email || "")}<br>
              <strong>Phone:</strong> ${escapeHTML(data.t6_phone || "")}<br>
              ${data.t6_address ? `<strong>Address:</strong> ${escapeHTML(data.t6_address)}` : ""}
            </p>
          </section>
          
          ${data.t6_skills ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Skills</h3>
              ${nl2ul(data.t6_skills)}
            </section>
          ` : ""}
        </div>
        
        <div class="column" style="padding: 25px;">
          ${data.t6_experience ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Experience</h3>
              ${nl2p(data.t6_experience)}
            </section>
          ` : ""}
          
          ${data.t6_education ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Education</h3>
              ${nl2p(data.t6_education)}
            </section>
          ` : ""}
          
          ${data.t6_certifications ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #0f766e; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #14b8a6; font-size: 18px;">Certifications</h3>
              ${nl2ul(data.t6_certifications)}
            </section>
          ` : ""}
        </div>
      </div>
    </div>`;
  break;

  // 💖 Template 7: Elegant Pink
case "template7":
  const t7_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #f9a8d4; margin: 0 auto 20px; display: block;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 140px; height: 140px; border-radius: 50%; object-fit: cover; border: 6px solid #f9a8d4; margin: 0 auto 20px; display: block;" />`;
  
  html = `
    <div class="template7 resume" style="display: flex; min-height: 297mm; font-family: Arial, sans-serif; background: white;">
      <div class="left" style="width: 38%; background: linear-gradient(180deg, #db2777 0%, #be185d 100%); color: white; padding: 28px;">
        ${t7_imgTag}
        <div class="name" style="font-size: 28px; font-weight: bold; margin-bottom: 8px; text-align: center;">${data.t7_name || "Your Name"}</div>
        ${data.t7_title ? `<div class="title" style="font-size: 16px; opacity: 0.9; text-align: center;">${escapeHTML(data.t7_title)}</div>` : ""}
        
        <section style="margin: 30px 0;">
          <h3 style="border-bottom: 1px solid #f9a8d4; padding-bottom: 8px; margin: 0 0 15px 0; font-size: 18px; color: #fbcfe8;">Contact</h3>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 10px 0;">📧 ${escapeHTML(data.t7_email || "")}</p>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 10px 0;">📱 ${escapeHTML(data.t7_phone || "")}</p>
          ${data.t7_address ? `<p style="font-size: 14px; line-height: 1.5; margin: 0 0 10px 0;">📍 ${escapeHTML(data.t7_address)}</p>` : ""}
          ${data.t7_linkedin ? `<p style="font-size: 14px; line-height: 1.5; margin: 0 0 10px 0;">💼 ${escapeHTML(data.t7_linkedin)}</p>` : ""}
        </section>
        
        ${data.t7_skills ? `
          <section style="margin: 30px 0;">
            <h3 style="border-bottom: 1px solid #f9a8d4; padding-bottom: 8px; margin: 0 0 15px 0; font-size: 18px; color: #fbcfe8;">Skills</h3>
            ${nl2ul(data.t7_skills)}
          </section>
        ` : ""}
        
        ${data.t7_languages ? `
          <section style="margin: 30px 0;">
            <h3 style="border-bottom: 1px solid #f9a8d4; padding-bottom: 8px; margin: 0 0 15px 0; font-size: 18px; color: #fbcfe8;">Languages</h3>
            ${nl2ul(data.t7_languages)}
          </section>
        ` : ""}
      </div>
      
      <div class="right" style="width: 62%; padding: 32px; background: #fdf2f8;">
        ${data.t7_summary ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #db2777; padding-bottom: 6px; margin: 0 0 15px 0; font-size: 18px; color: #db2777;">Professional Summary</h3>
            <p style="font-size: 14px; line-height: 1.5; color: #4b5563;">${escapeHTML(data.t7_summary)}</p>
          </section>
        ` : ""}
        
        ${data.t7_experience ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #db2777; padding-bottom: 6px; margin: 0 0 15px 0; font-size: 18px; color: #db2777;">Work Experience</h3>
            ${nl2p(data.t7_experience)}
          </section>
        ` : ""}
        
        ${data.t7_education ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #db2777; padding-bottom: 6px; margin: 0 0 15px 0; font-size: 18px; color: #db2777;">Education</h3>
            ${nl2p(data.t7_education)}
          </section>
        ` : ""}
        
        ${data.t7_achievements ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 2px solid #db2777; padding-bottom: 6px; margin: 0 0 15px 0; font-size: 18px; color: #db2777;">Achievements</h3>
            ${nl2ul(data.t7_achievements)}
          </section>
        ` : ""}
      </div>
    </div>`;
  break;

// 🔘 Template 8: Modern Gray
case "template8":
  const t8_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid #6b7280; margin: 0 auto 18px; display: block;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid #6b7280; margin: 0 auto 18px; display: block;" />`;
  
  html = `
    <div class="template8 resume" style="display: flex; min-height: 297mm; font-family: Arial, sans-serif; background: white; border: 1px solid #e5e7eb;">
      <div class="left" style="width: 32%; background: #374151; color: white; padding: 24px;">
        ${t8_imgTag}
        <div class="name" style="font-size: 24px; font-weight: bold; margin-bottom: 8px; text-align: center;">${data.t8_name || "Your Name"}</div>
        ${data.t8_title ? `<div class="title" style="font-size: 15px; color: #d1d5db; text-align: center;">${escapeHTML(data.t8_title)}</div>` : ""}
        
        <section style="margin: 25px 0;">
          <h3 style="border-bottom: 1px solid #4b5563; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #f3f4f6;">Contact</h3>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">${escapeHTML(data.t8_email || "")}</p>
          <p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">${escapeHTML(data.t8_phone || "")}</p>
          ${data.t8_address ? `<p style="font-size: 14px; line-height: 1.5; margin: 0 0 8px 0;">${escapeHTML(data.t8_address)}</p>` : ""}
        </section>
        
        ${data.t8_skills ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 1px solid #4b5563; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #f3f4f6;">Skills</h3>
            ${nl2ul(data.t8_skills)}
          </section>
        ` : ""}
        
        ${data.t8_languages ? `
          <section style="margin: 25px 0;">
            <h3 style="border-bottom: 1px solid #4b5563; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #f3f4f6;">Languages</h3>
            ${nl2ul(data.t8_languages)}
          </section>
        ` : ""}
      </div>
      
      <div class="right" style="width: 68%; padding: 28px; background: #f9fafb;">
        ${data.t8_summary ? `
          <section style="margin: 20px 0;">
            <h3 style="border-bottom: 1px solid #d1d5db; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #374151;">Professional Summary</h3>
            <p style="font-size: 14px; line-height: 1.5; color: #4b5563;">${escapeHTML(data.t8_summary)}</p>
          </section>
        ` : ""}
        
        ${data.t8_experience ? `
          <section style="margin: 20px 0;">
            <h3 style="border-bottom: 1px solid #d1d5db; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #374151;">Experience</h3>
            ${nl2p(data.t8_experience)}
          </section>
        ` : ""}
        
        ${data.t8_education ? `
          <section style="margin: 20px 0;">
            <h3 style="border-bottom: 1px solid #d1d5db; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #374151;">Education</h3>
            ${nl2p(data.t8_education)}
          </section>
        ` : ""}
        
        ${data.t8_certifications ? `
          <section style="margin: 20px 0;">
            <h3 style="border-bottom: 1px solid #d1d5db; padding-bottom: 6px; margin: 0 0 12px 0; font-size: 17px; color: #374151;">Certifications</h3>
            ${nl2ul(data.t8_certifications)}
          </section>
        ` : ""}
      </div>
    </div>`;
  break;

// 🔴 Template 9: Vibrant Red
case "template9":
  const t9_imgTag = data.photo ? `<img src="${data.photo}" class="avatar" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid white;" />` : 
    `<img src="https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg" class="avatar" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid white;" />`;
  
  html = `
    <div class="template9 resume" style="min-height: 297mm; font-family: Arial, sans-serif; background: white;">
      <div class="header" style="background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); color: white; padding: 20px 30px;">
        <div class="header-top" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
          <div>
            <div class="name" style="font-size: 26px; font-weight: bold;">${data.t9_name || "Your Name"}</div>
            ${data.t9_title ? `<div class="title" style="font-size: 16px; opacity: 0.9;">${escapeHTML(data.t9_title)}</div>` : ""}
          </div>
          ${t9_imgTag}
        </div>
        <div class="contact-info" style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 10px; font-size: 14px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.3);">
          ${data.t9_email ? `<span>📧 ${escapeHTML(data.t9_email)}</span>` : ""}
          ${data.t9_phone ? `<span>📱 ${escapeHTML(data.t9_phone)}</span>` : ""}
          ${data.t9_linkedin ? `<span>💼 ${escapeHTML(data.t9_linkedin)}</span>` : ""}
        </div>
      </div>
      <div class="content-split" style="display: flex; min-height: calc(297mm - 160px);">
        <div class="left" style="width: 45%; background: #fef2f2; padding: 25px;">
          ${data.t9_summary ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Summary</h3>
              <p style="font-size: 14px; line-height: 1.5; color: #4b5563;">${escapeHTML(data.t9_summary)}</p>
            </section>
          ` : ""}
          
          ${data.t9_skills ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Skills</h3>
              ${nl2ul(data.t9_skills)}
            </section>
          ` : ""}
          
          ${data.t9_languages ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Languages</h3>
              ${nl2ul(data.t9_languages)}
            </section>
          ` : ""}
          
          ${data.t9_hobbies ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Hobbies</h3>
              ${nl2ul(data.t9_hobbies)}
            </section>
          ` : ""}
        </div>
        
        <div class="right" style="width: 55%; padding: 25px;">
          ${data.t9_experience ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Experience</h3>
              ${nl2p(data.t9_experience)}
            </section>
          ` : ""}
          
          ${data.t9_education ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Education</h3>
              ${nl2p(data.t9_education)}
            </section>
          ` : ""}
          
          ${data.t9_projects ? `
            <section style="margin: 20px 0;">
              <h3 style="color: #dc2626; margin: 0 0 10px; padding-bottom: 5px; border-bottom: 2px solid #ef4444; font-size: 18px;">Projects</h3>
              ${nl2p(data.t9_projects)}
            </section>
          ` : ""}
        </div>
      </div>
    </div>`;
  break;

  }

  output.innerHTML = html;
});

// 🧾 Downloads - IMPROVED PDF GENERATION
function downloadPDF() {
  const element = document.getElementById("resumeOutput");
  if (!element) {
    alert("No resume content found!");
    return;
  }
  
  // Clone the element to avoid modifying the original
  const elementClone = element.cloneNode(true);
  
  // Add print-specific styles
  const printStyles = `
    <style>
      @media print {
        body * {
          visibility: hidden;
        }
        #resumeOutput, #resumeOutput * {
          visibility: visible;
        }
        #resumeOutput {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
        }
      }
      .resume {
        page-break-inside: avoid;
      }
      .left, .right {
        page-break-inside: avoid;
      }
    </style>
  `;
  
  const opt = {
    margin: [5, 5, 5, 5],
    filename: 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2,
      useCORS: true,
      logging: false,
      width: element.offsetWidth,
      height: element.offsetHeight
    },
    jsPDF: { 
      unit: 'mm', 
      format: 'a4', 
      orientation: 'portrait',
      compress: true
    }
  };
  
  // Create a temporary container with the cloned content and print styles
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = printStyles + elementClone.outerHTML;
  document.body.appendChild(tempDiv);
  
  html2pdf()
    .set(opt)
    .from(tempDiv)
    .save()
    .finally(() => {
      // Clean up
      document.body.removeChild(tempDiv);
    });
}

function downloadIMG() {
  const element = document.getElementById("resumeOutput");
  if (!element) {
    alert("No resume content found!");
    return;
  }
  
  html2canvas(element, { 
    scale: 2,
    useCORS: true,
    logging: false,
    width: element.offsetWidth,
    height: element.offsetHeight,
    backgroundColor: '#ffffff'
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "resume.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }).catch(err => {
    console.error("Error generating image:", err);
    alert("Failed to generate image. Please try again.");
  });
}

function downloadDOC() {
  const element = document.getElementById("resumeOutput");
  if (!element) {
    alert("No resume content found!");
    return;
  }
  
  const preHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" 
          xmlns:w="urn:schemas-microsoft-com:office:word" 
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8">
      <title>Resume</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .resume { width: 100%; }
        .left, .right { float: left; }
        ul { margin: 5px 0; padding-left: 20px; }
        li { margin: 2px 0; }
        p { margin: 8px 0; line-height: 1.4; }
      </style>
    </head>
    <body>`;
  const postHtml = "</body></html>";
  const html = preHtml + element.outerHTML + postHtml;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'resume.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Preview function for the new index.html
function showPreview(tpl) {
  const previewImage = document.getElementById('templatePreview');
  switch(tpl) {
    case 'template1':
      previewImage.src = 'assets/Temp1.png';
      break;
    case 'template2':
      previewImage.src = 'assets/Temp2.png';
      break;
    case 'template3':
      previewImage.src = 'assets/Temp3.jpg';
      break;
    case 'template4':
      previewImage.src = 'assets/Temp4.jpg';
      break;
    default:
      previewImage.src = 'assets/defaultTemp.png';
  }
}

// Make functions globally available
window.goToForm = goToForm;
window.goBack = goBack;
window.goHome = goHome;
window.downloadPDF = downloadPDF;
window.downloadIMG = downloadIMG;
window.downloadDOC = downloadDOC;
window.showPreview = showPreview;