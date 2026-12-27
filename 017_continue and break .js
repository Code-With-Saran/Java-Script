// continue and break

let f=5
let ans=0
//break
for(let i=1;i<=f;i++){
    if(i==3){
        break
    }
    ans+=1
}
console.log(ans)

// continue
let f1=10
let ans1=0
for(let a=1;a<=f1;a++){
    if(a%2==0){
        ans1+=a
    }
    continue
}
console.log(ans1)