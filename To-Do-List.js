

localStorage.clear();
let m;
let kk;
let z = "todo";
let i = -1;
let a = document.querySelector("#fun11");
a.addEventListener("click",()=>{
    let b;
    i++;
    while(true)
    {
        b = prompt("Enter your activity");
        if(b=="")
        {
            alert("Please enter your activity");
        }
        else if(b==null)
        {
            break;
        }
        else
        {
            let z = b;
            b = z;
            break;
        }
    }

    if(b==null)
    {

    }
    else
    {
        m = `${z}${i}`;
    
        localStorage.setItem(m,JSON.stringify(b));
    
        let c = document.createElement("div");
        c.className = `content ${m}`;
        c.innerHTML = `<div>${b}</div><button class="kill" id="lol">Deletion</button>`;
        document.querySelector(".container").append(c);
    
        let e = document.createElement("span");
        e.className = `line ${m}`;
        document.querySelector(".container").append(e);
    
        let f = document.querySelector(".container");
        f.scrollTop = f.scrollHeight;

        
        let hh = 0;
        let bb = document.querySelectorAll(".kill");
        bb.forEach(i => {
            i.addEventListener("click",()=>{
                kk = i.parentElement.classList[1];

                document.querySelectorAll(`.${kk}`).forEach(i => {i.remove()});
                localStorage.removeItem(kk);
            });
        });
    }
})


let c = document.querySelector("#fun3");
c.onclick = () => {

    let a = document.querySelector(".ok");
    a.setAttribute("style","display:block");

    let b = document.querySelector(".webpage");
    b.setAttribute("style","display:block");

    let c = document.querySelector(".container2");
    c.setAttribute("style","display:block");

    let d = document.querySelector(".container");
    d.setAttribute("style","display:none");

    let e = document.querySelector(".fun");
    e.setAttribute("style","display:none");

    let f = document.querySelector(".main");
    f.setAttribute("style","display:none");

    let g = document.querySelector(".act");
    g.setAttribute("style","display:block");



    for(let i=0;i<localStorage.length;i++)
    {
        let j = localStorage.key(i);
        if(j.startsWith("todo"))
        {
            let a = JSON.parse(localStorage.getItem(j));
            let b = document.createElement("div");
            b.className = `web ${j}`;
            b.innerText = `${a}`;
            document.querySelector(".webpage").append(b);
            let c = document.createElement("div");
            c.className = `line2 ${j}`;
            document.querySelector(".webpage").append(c);
        }
    }

    localStorage.clear();
}

let d = document.querySelector(".ok");
d.onclick = () => {

    let a = document.querySelector(".ok");
    a.setAttribute("style","display:none");

    let b = document.querySelector(".webpage");
    b.setAttribute("style","display:none");

    let c = document.querySelector(".container2");
    c.setAttribute("style","display:none");

    let g = document.querySelector(".act");
    g.setAttribute("style","display:none");

    let d = document.querySelector(".container");
    d.setAttribute("style","display:flex");

    let e = document.querySelector(".fun");
    e.setAttribute("style","display:flex");

    let f = document.querySelector(".main");
    f.setAttribute("style","display:flex");
}














