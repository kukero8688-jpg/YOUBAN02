// Compiled module from src/components/ui/button.tsx.
export default e=>{
  "use strict";
  var t=e.i(50629),r=e.i(40635),n=e.i(23544),a=e.i(19138),l=e.i(47221);
  let o=(0,a.f)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{
    variants:{
      variant:{
        default:"bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:"hover:bg-accent hover:text-accent-foreground",
        link:"text-primary underline-offset-4 hover:underline"
      },
      size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}
    },
    defaultVariants:{variant:"default",size:"default"}
  }),
  u=r.forwardRef(({className:e,variant:r,size:a,asChild:u=!1,...s},i)=>{
    let d=u?n.M:"button";
    return(0,t.jsx)(d,{
      "data-source-location":"src/components/ui/button.tsx:46:7","data-source-stack":'{"fileName":"src/components/ui/button.tsx","lineNumber":46,"columnNumber":7,"endLine":50,"endColumn":9,"elementType":"Comp","tagName":"comp","attributes":[{"name":"className","hasValue":true,"line":47,"column":8},{"name":"ref","hasValue":true,"line":48,"column":8}],"hasChildren":false,"parentElement":null}',"data-element-type":"Comp","data-line-number":"46","data-real-file":"src/components/ui/button.tsx","data-real-line":"46","data-real-column":"7","data-injected-source":"enter-next",
      className:(0,l.f)(o({variant:r,size:a,className:e})),
      ref:i,
      ...s
    })
  });
  u.displayName="Button",e.s([
    "f",
    0,
    ({error:e,reset:n})=>{
      let a;
      (0,r.useEffect)(()=>{
        console.error("ErrorBoundary caught a runtime error:",e,void 0)
      },[e]);
      return(0,r.useLayoutEffect)(()=>{
        let e=()=>window.dispatchEvent(new Event("enter:preview-error-boundary"));
        return e(),()=>{
          e()
        }
      },[]),(0,t.jsx)("div",{
        "data-source-location":"src/components/error-boundary/error-fallback.tsx:33:5","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":33,"columnNumber":5,"endLine":59,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"role","hasValue":true,"line":34,"column":6},{"name":"data-enter-error-boundary","hasValue":true,"line":35,"column":6},{"name":"className","hasValue":true,"line":36,"column":6}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"33","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"33","data-real-column":"5","data-injected-source":"enter-next",
        role:"alert",
        "data-enter-error-boundary":"active",
        className:"flex min-h-screen items-center justify-center bg-background p-6",
        children:(0,t.jsxs)("div",{
          "data-source-location":"src/components/error-boundary/error-fallback.tsx:38:7","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":38,"columnNumber":7,"endLine":58,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":38,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"38","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"38","data-real-column":"7","data-injected-source":"enter-next",
          className:"w-full max-w-md text-center",
          children:[
            (0,t.jsx)("h1",{
              "data-source-location":"src/components/error-boundary/error-fallback.tsx:39:9","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":39,"columnNumber":9,"endLine":41,"endColumn":14,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":39,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"39","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"39","data-real-column":"9","data-injected-source":"enter-next",
              className:"mb-2 text-2xl font-semibold text-foreground",
              children:"Something went wrong"
            }),
            (0,t.jsx)("p",{
              "data-source-location":"src/components/error-boundary/error-fallback.tsx:42:9","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":42,"columnNumber":9,"endLine":44,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":42,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"42","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"42","data-real-column":"9","data-injected-source":"enter-next",
              className:"mb-6 text-muted-foreground",
              children:"An unexpected error occurred. Please try again."
            }),
            a&&(0,t.jsx)("pre",{
              "data-source-location":"src/components/error-boundary/error-fallback.tsx:46:11","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":46,"columnNumber":11,"endLine":48,"endColumn":17,"elementType":"pre","tagName":"pre","attributes":[{"name":"className","hasValue":true,"line":46,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"pre","data-line-number":"46","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"46","data-real-column":"11","data-injected-source":"enter-next",
              className:"mb-6 whitespace-pre-wrap break-words rounded-md bg-muted p-3 text-left text-sm text-muted-foreground",
              children:a
            }),
            (0,t.jsxs)("div",{
              "data-source-location":"src/components/error-boundary/error-fallback.tsx:50:9","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":50,"columnNumber":9,"endLine":57,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":50,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"50","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"50","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex justify-center gap-3",
              children:[
                n&&(0,t.jsx)(u,{
                  "data-source-location":"src/components/error-boundary/error-fallback.tsx:51:21","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":51,"columnNumber":21,"endLine":51,"endColumn":63,"elementType":"Button","tagName":"button","attributes":[{"name":"onClick","hasValue":true,"line":51,"column":28}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"51","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"51","data-real-column":"21","data-injected-source":"enter-next",
                  onClick:n,
                  children:"Try again"
                }),
                (0,t.jsx)(u,{
                  "data-source-location":"src/components/error-boundary/error-fallback.tsx:52:11","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":52,"columnNumber":11,"endLine":56,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":52,"column":18},{"name":"asChild","hasValue":false,"line":52,"column":36}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"52","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"52","data-real-column":"11","data-injected-source":"enter-next",
                  variant:"outline",
                  asChild:!0,
                  children:(0,t.jsx)("a",{
                    "data-source-location":"src/components/error-boundary/error-fallback.tsx:55:13","data-source-stack":'{"fileName":"src/components/error-boundary/error-fallback.tsx","lineNumber":55,"columnNumber":13,"endLine":55,"endColumn":41,"elementType":"a","tagName":"a","attributes":[{"name":"href","hasValue":true,"line":55,"column":15}],"hasChildren":true,"parentElement":"Button"}',"data-element-type":"a","data-line-number":"55","data-real-file":"src/components/error-boundary/error-fallback.tsx","data-real-line":"55","data-real-column":"13","data-injected-source":"enter-next",
                    href:"/",
                    children:"Back to home"
                  })
                })
              ]
            })
          ]
        })
      })
    }
  ],49998)
};
