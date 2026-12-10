export function interest(n,p,r,t) {
    let result= p*(1+(r/n))**(n*t);
    return result;
}