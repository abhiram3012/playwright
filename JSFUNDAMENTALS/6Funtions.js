setTimeout(() => {
    console.log("3 seconds");
    setTimeout(()=>{
        console.log("2 seconds");
        setTimeout(()=>{
            console.log("1 second");
        },1000);
    },2000)
}, 3000);

setTimeout(()=>{
    console.log("3");
},3000)

setTimeout(()=>{
    console.log("1");
},1000)

