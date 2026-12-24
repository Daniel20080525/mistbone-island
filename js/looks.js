// 可選角色
const PRE=[
{n:'清冷',f:1,fb:'f_asian',ht:1,hair:0x14100e,skin:0xfbe4d2,fc:{fw:-.3,fl:.15,fv:.3,cb:.15,cv:-.25,ec:.35,es:.1,nd:.35,nt:-.3,nw:-.2,mw:-.15,ma:-.1},mk:{la:.45,lc:0xc8505a,el:.75,bw:.7,ba:.35,ir:1.12}},
{n:'甜美',f:1,fb:'f_asian',ht:10,hair:0x4a2c1a,skin:0xf8d8c0,fc:{fl:-.35,fo:-.3,cv:.2,ch:-.25,es:.5,eh:.35,ec:-.1,ed:.1,eb:.35,np:.25,nl:-.2,mw:-.2,ml:.25,ma:.45},mk:{la:.5,lc:0xe08a78,bs:.5,el:.5,bw:.75,ba:0,ir:1.2}},
{n:'明豔',f:1,fb:'f_cau',ht:9,hair:0x7a4a26,skin:0xf8d8c0,fc:{cb:.35,jw:-.2,jb:.2,es:.25,ec:.3,nd:.1,nb:-.3,mu:.35,ml:.4,mw:.1,bu_f:.2},mk:{la:.8,lc:0xb83040,el:.8,es:.4,bw:.9,ba:.55,ec:0x5e3a1e,ir:1.08}},
{n:'混血',f:1,fb:'f_mix',ht:9,hair:0x2a1a12,skin:0xeabf98,fc:{cb:.25,cv:-.2,es:.3,nw:-.35,nt:-.3,nn:-.35,mu:.1,ml:.15,ma:.25},mk:{la:.5,lc:0xa85a5a,el:.65,bw:.9,ba:.3,ec:0x7a5a2a}},
{n:'知性',f:1,fb:'f_asian',ht:10,hair:0x2a1a12,skin:0xf2ccaa,fc:{fl:.1,fw:-.15,cb:.1,es:.1,nd:.3,nb:-.2,mw:.05,ma:.15,nh:.2},mk:{la:.4,lc:0xd06a58,el:.45,bw:.85,ba:.2}},
{n:'元氣',f:1,fb:'f_asian',ht:5,hair:0x4a2c1a,skin:0xf2ccaa,fc:{fl:-.2,cv:.05,es:.35,eh:.2,eb:.2,np:.2,ma:.6,mw:.15,mm_f:.2},mk:{la:.35,lc:0xe08a78,bs:.35,el:.35,bw:.9,ba:.1,ir:1.15}},
{n:'黑珍珠',f:1,fb:'f_afr',ht:4,hair:0x14100e,skin:0x7c4e30,fc:{cb:.3,cv:-.3,es:.3,nw:-.2,nn:-.25,mu:-.05,hp:.25},mk:{la:.55,lc:0x9a2032,el:.6,bw:.9,ba:.4}},
{n:'動漫',f:1,fb:'f_cau',ht:5,hair:0xe888a8,skin:0xfbe4d2,fc:{fl:-.4,fv:.4,ch:-.2,es:.8,eh:.5,ed:.1,nw:-.4,nl:-.4,np:.4,nt:-.4,mw:-.45,ma:.35,hz:.25},mk:{la:.45,lc:0xd8787c,bs:.5,el:.8,bw:.55,ec:0x4a86b8,ir:1.3}},
{n:'韓系',f:0,fb:'m_asian',ht:3,hair:0x14100e,skin:0xf8d8c0,fc:{fw:-.25,fv:.2,jb:-.15,cv:-.15,es:.15,ef:.2,nd:.35,nt:-.25,nw:-.2,ml:.2,ma:.2,sh:.15},mk:{la:.18,lc:0xd8787c,bw:1.05,ba:0,bd:0,ir:1.08}},
{n:'硬漢',f:0,fb:'m_cau',ht:7,hair:0x2a1a12,skin:0xeabf98,fc:{fo:.35,jw:.25,jb:.5,cp:.35,cb:.3,cv:-.3,bh:-.35,nd:.1,mu:-.2,mm_m:.7,sh:.45,nk:.4,bu_m:.5},mk:{bw:1.35,ba:.05,bd:.45}},
{n:'紳士',f:0,fb:'m_cau',ht:0,hair:0x4a2c1a,skin:0xf8d8c0,fc:{fl:.15,fw:-.2,jb:.25,cb:.35,cv:-.35,nb:-.15,nd:.15,ec:.1,ma:.1},mk:{bw:1.1,ba:.15,ec:0x4a86b8,bd:.12}},
{n:'少年',f:0,fb:'m_asian',ht:3,hair:0x4a2c1a,skin:0xf8d8c0,fc:{fl:-.2,fv:.35,jb:-.4,cp:-.1,cv:.05,es:.4,eh:.3,np:.15,nl:-.15,ml:.2,ma:.45,sh:-.2,mm_m:-.3},mk:{la:.2,lc:0xe08a78,bw:.95,bd:0,ir:1.15}},
{n:'酷帥',f:0,fb:'m_asian',ht:0,hair:0x14100e,skin:0xf2ccaa,fc:{fw:-.2,fl:.12,jb:.3,cb:.35,cv:-.4,eh:-.15,ec:.4,bh:-.3,nd:.4,nb:-.2,mw:.05,ma:-.1,sh:.2},mk:{bw:1.2,ba:.35,bd:.08}},
{n:'混血',f:0,fb:'m_cau',ht:4,hair:0x2a1a12,skin:0xdca97c,fc:{fw:-.1,cb:.25,es:.2,nw:-.1,ml:.25,mu:.1,ma:.2,jb:.2},mk:{bw:1.2,ba:.1,bd:.3,ec:0x7a5a2a}},
{n:'黑曜',f:0,fb:'m_afr',ht:7,hair:0x14100e,skin:0x7c4e30,fc:{jb:.3,cb:.25,cv:-.3,nn:-.25,nw:-.2,ma:.15,mm_m:.4,sh:.3},mk:{bw:1.15,bd:.2}},
{n:'大叔',f:0,fb:'m_old',ht:0,hair:0x4a4a4c,skin:0xeabf98,fc:{jb:.2,cv:-.1,nw:-.1,ma:.2},mk:{bw:1.2,bd:.6}}];

const W=[{top:0x4a5a44,leg:0x4a4438},{top:0x7a4a30,leg:0x34383e},{top:0x3a4a5a,leg:0x5a4a38},{top:0x8a7a5a,leg:0x3a3a34}];
export const LOOKS=PRE.map((p,i)=>({w:1,s:p.f?.97:1,sl:i%2,shoe:0x4a3424,...W[i%4],...p}));
