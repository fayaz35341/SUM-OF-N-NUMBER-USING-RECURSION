class Sol{
    f(n){
        if (n<=1){
            return n
        }
        let s= n+ this.f(n-1)
        return s
    }
}
const n=parseInt(prompt('enter a number'))
console.log(new Sol().f(n))
    
