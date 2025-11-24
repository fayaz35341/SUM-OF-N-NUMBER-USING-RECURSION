class Sol:
    def f(self,n):
        if n<=1:
            return n
        s= n+ self.f(n-1)
        return s
n=int(input())
print(Sol().f(n))
    
