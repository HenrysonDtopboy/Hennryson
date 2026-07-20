const mainpage = document.getElementById("main");
const btn = document.getElementById("btn");
const btn2 = document.getElementById('btn2');
const welcome = document.querySelector(".welcomeuser");
const usernamespan = document.querySelector(".username");
const socialpage = document.getElementById('socialpage');
const useridEl = document.getElementById('userid');
const msg = document.getElementById('msg');
const form = document.getElementById('form');
const signuppage = document.getElementById('main2')
signuppage.style.display = 'none'
const signuplinkbtn = document.querySelector('.link');
const signupmsg = document.getElementById('signupmsg');
const signupbtn = document.getElementById("signupbtn");
const signupform = document.getElementById('signupform')
let savedusers =  JSON.parse(localStorage.getItem('users')) || [];
let alluser = [];
let curuser;

function showPage(page) {
    mainpage.style.display = "none";
    welcome.classList.remove("show");
    socialpage.style.display = "none";
    page.style.display = "flex";
}

function userverified() {
    mainpage.style.display = "none";
    usernamespan.textContent = curuser.name.toUpperCase();
    welcome.classList.add("show");
}
function signupcomplete() {
mainpage.style.display = 'block'
signuppage.style.display = 'none'
}
const userrealinfo = async () => {
    try {
        btn.disabled= true;
        console.log("loading fetched data");
        const response = await fetch('./userinfo.json');
        if (!response.ok) {
            throw new Error (`HTTp Error: ${response.status}`)
        } 
         btn.disabled= false;
    console.log("data fetched");

    const getinfo = await response.json();
    console.log('userinfo',getinfo)
        alluser = [...getinfo.userinfo,...savedusers];
    console.log('uder',alluser)
    } catch (e) {
        console.log('failed to load userinfo:',e)
        alluser=[...savedusers]
    }
}
userrealinfo()
.then(()=>{
// Login
form.addEventListener('submit', (e) => {
    e.preventDefault();
    btn.disabled = true;
    const userinfo = {
        username: document.getElementById('username').value.trim().toLowerCase(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        phoneNum: document.getElementById('phone').value.trim(),
        password: document.getElementById('password').value
    };

    const userexists = alluser.find(user =>
        user.name === userinfo.username &&
        user.email === userinfo.email &&
        String(user.phone) === userinfo.phoneNum &&
        user.password === userinfo.password
    );

    curuser = userexists;
    if (userexists) {
        msg.textContent = 'Login successful';
        msg.style.color = 'green';
        setTimeout(userverified, 800);
    }
  /*  if(user){
          msg.textContent = 'Login successful';
  msg.style.color = 'green';
  setTimeout(userverified, 800);
    }*/
    else {
        msg.textContent = 'Login failed. Check your details';
        msg.style.color = 'red';
    }
    btn.disabled = false;
});
});
//signup page
signuplinkbtn.addEventListener('click',()=>{
    mainpage.style.display='none'
    signuppage.style.display='block'
})
signupform.addEventListener('submit',(e)=>{
    e.preventDefault();
    signupbtn.disabled = true;
    const newuser = {
        name : document.getElementById('newusername').value.trim().toLowerCase(),
         email : document.getElementById('newemail').value.trim().toLowerCase(),
        phone : document.getElementById('newphone').value.trim().toLowerCase(),
        password : document.getElementById('newpassword').value
    };
const newuserexists = alluser.find(usr => usr.email === newuser.email)
if (newuserexists) {
    signupmsg.textContent = 'user already exists';
    signupmsg.style.color = "red"
    signupbtn.disabled = false;
    return;
}
savedusers.push(newuser)
localStorage.setItem('users',JSON.stringify(savedusers))
alluser.push(newuser);

    signupmsg.textContent = 'account created';
    signupmsg.style.color = "purple"
    signupbtn.disabled = false;
    signupform.reset();
    setTimeout(signupcomplete,1500);
})
// Go to social page
btn2.addEventListener('click', () => {
    welcome.classList.remove("show");
    socialpage.style.display = 'block';
    useridEl.textContent = curuser.name; // show name on profile
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    curuser = null;
    document.getElementById('form').reset();
    msg.textContent = '';
    socialpage.style.display = 'none';
    mainpage.style.display = 'flex';
});

// Posting
const postBtn = document.getElementById("postBtn");
const postInput = document.getElementById("postInput");
const postsContainer = document.getElementById("posts");

postBtn.addEventListener("click", () => {
    const text = postInput.value.trim();
    if (text === "") return;

    const newPost = `
        <div class="post">
            <div class="post-header">
                <img src="superikenna.png" class="avatar-sm">
                <div>
                    <b>${curuser.name}</b>
                    <p>Just now</p>
                </div>
            </div>
            <p class="post-text">${text}</p>
            <div class="post-actions">
                <button class="likeBtn">❤️ 0 Likes</button>
                <button>💬 Comment</button>
            </div>
        </div>
    `;
    postsContainer.insertAdjacentHTML("afterbegin", newPost);
    postInput.value = "";
});

// Basic like button
postsContainer.addEventListener('click', (e) => {
    if(e.target.classList.contains('likeBtn')){
        let likes = parseInt(e.target.textContent.match(/\d+/)[0]);
        e.target.textContent = `❤️ ${likes + 1} Likes`;
    }
});