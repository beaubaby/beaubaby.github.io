import { test } from '@playwright/test';
const R='http://localhost:4321', F='http://localhost:4322/base-check';
const pages={home:R+'/',about:R+'/about/',blog:R+'/blog/',travel:R+'/blog/category/travel/',research:R+'/research/',contact:R+'/contact/',post:R+'/blog/google-cloud-deployment-manager/',notfound:R+'/404.html',fxhome:F+'/',fxbooks:F+'/blog/category/books/',fxpost:F+'/blog/thai-tech/'};
for (const [vp,width,height] of [['phone',390,844],['desk',1280,900],['tab',900,700]]) test.describe(vp,()=>{
  test.use({viewport:{width,height},isMobile:vp==='phone',hasTouch:vp==='phone'});
  for (const [n,u] of Object.entries(pages)) test(n,async({page})=>{
    await page.goto(u); await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(200);
    await page.screenshot({path:`shots/${vp}-${n}.jpg`,type:'jpeg',quality:70});
    if (vp!=='tab') await page.screenshot({path:`shots/${vp}-${n}-full.jpg`,type:'jpeg',quality:60,fullPage:true});
    console.log(vp,n,await page.evaluate(()=>[document.documentElement.scrollWidth-document.documentElement.clientWidth,document.querySelector('header.site').scrollHeight-document.querySelector('header.site').clientHeight,[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join('+')].join(' ')));
  });
});
