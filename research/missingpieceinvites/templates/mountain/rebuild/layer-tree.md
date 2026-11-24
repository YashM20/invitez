# mountain — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/mountain · page source: `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/Iq8OD5mQqHqVpwn8rciP/XHYqvLQUXRcjGQMcpmWy/bmdQ7AEa3.js`

Breakpoints: **Tablet** `(min-width: 810px) and (max-width: 1199.98px)` (`.framer-v-1l9f9eo`), **Desktop** `(min-width: 1200px)` (`.framer-v-3nf04q`), **Phone** `(max-width: 809.98px)` (`.framer-v-124291v`)

Page height: mobile 12648px · desktop 11185px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-3nf04q` — M 0,0 390×12648 · D 0,0 1440×11185
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1200px; · Phone: background-color:unset; width:390px
  - computed(M): overflow:clip
  - **Smooth Scroll** _code-component: Smooth Scroll_ `.framer-1waoh23-container` — M hidden · D hidden
    - css: height:auto; position:relative; width:auto
    - props: Intensity=30
    - props by breakpoint: {"Tablet": {"intensity": 10}}
  - **Container** _frame_ `.framer-t10cp0` — M 0,0 390×12648 · D 0,0 1440×11185
    - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px; position:relative; width:100%
    - computed(M): overflow:clip
    - **Main** _frame_ `.framer-g116mj` — M 0,0 390×12648 · D 0,0 1440×11185
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1px
      - **Music** _frame_ `.framer-10izldj` — M 195,620 1×1 · D 720,10 1×1
        - css: display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:10px; width:min-content; z-index:10; · Phone: top:620px
        - computed(M): position:sticky; top:620px; zIndex:10
        - **Add your music file** _code-component: Audio_ `.framer-exthyr-container` — M 320,637 42×42 · D 1250,110 1×29
          - css: height:29px; position:absolute; right:-530px; top:100px; width:1px; z-index:10; · Phone: height:39px; right:-165px; top:19px; width:39px
          - computed(M): position:absolute; top:19px; zIndex:10; transform:matrix(1.0829, 0, 0, 1.0829, 0, 0)
          - fx: loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False
          - props: Player=rgba(171, 149, 70, 0.9); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; Font={}; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=False; Progress=0; Progress=rgb(255, 255, 255); Play/Pause=True; Time=False; Track=False; srcFile=https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3; Source=Upload; srcUrl=https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3; topLeftRadius=8; topRightRadius=8; Track=rgb(255, 255, 255); volume=100
          - props by breakpoint: {"Phone": {"background": "rgba(196, 164, 49, 0.9)", "borderRadius": 20, "bottomLeftRadius": 20, "bottomRightRadius": 20, "onPlayGlobalPauseOption": "pause", "padding": 10, "paddingBottom": 10, "paddingLeft": 10, "paddingRight": 10, "paddingTop": 10, "playing": true, "srcUrl": "", "topLeftRadius": 20
      - **Watermark** _frame_ `.framer-bo7x1i` — M 0,10 390×1 · D 0,130 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-1rzxnh9-container` — M 24,507 343×77 · D 163,539 327×73
          - css: height:73px; left:calc(22.66666666666669% - 327px / 2); position:absolute; top:calc(44500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(53500% - 77px / 2); width:343px
          - computed(M): position:absolute; top:496.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1+202"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+2+496.5"}}}
      - **Watermark** _frame_ `.framer-hmg421` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
        - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:10
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-1rxclm9-container` — M 24,670 343×77 · D –
          - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(69800% - 77px / 2); width:343px; z-index:3
          - computed(M): position:absolute; top:659.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1+659.5"}}}
        - **Trans** _image_ `.framer-fz1joa` — M 0,10 392×850 · D –
          - css: aspect-ratio:0.4612676056338028 / 1; height:auto; left:0px; position:absolute; right:-2px; top:0px; z-index:9
          - computed(M): position:absolute; top:0px; zIndex:9
          - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
      - **Watermark** _frame_ `.framer-5uv2ui` — M 0,10 390×1 · D 0,150 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-ayn21s-container` — M 24,54 343×77 · D 881,720 327×73
          - css: height:73px; left:calc(72.50000000000001% - 327px / 2); position:absolute; top:calc(60600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8200% - 77px / 2); width:343px
          - computed(M): position:absolute; top:43.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+2+409"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+8+43.5"}}}
      - **Watermark** _frame_ `.framer-qpmwt8` — M 0,10 390×1 · D 0,150 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-1g6sy50-container` — M 24,54 343×77 · D 316,670 327×73
          - css: height:73px; left:calc(33.33333333333336% - 327px / 2); position:absolute; top:calc(55600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8200% - 77px / 2); width:343px
          - computed(M): position:absolute; top:43.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+3+409"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+4+43.5"}}}
      - **Watermark** _frame_ `.framer-qlfn9l` — M 0,10 390×1 · D 0,130 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-bgum6g-container` — M 24,357 343×77 · D 647,438 327×73
          - css: height:73px; left:calc(56.25000000000002% - 327px / 2); position:absolute; top:calc(34400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(38500% - 77px / 2); width:343px
          - computed(M): position:absolute; top:346.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+4+305"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+3+346.5"}}}
      - **Watermark** _frame_ `.framer-w0l22n` — M 0,10 390×1 · D 0,100 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-skkinu-container` — M 24,229 343×77 · D 233,168 327×73
          - css: height:73px; left:calc(27.500000000000025% - 327px / 2); position:absolute; top:calc(10400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(25700% - 77px / 2); width:343px
          - computed(M): position:absolute; top:218.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+5+91"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+5+218.5"}}}
      - **Watermark** _frame_ `.framer-1ayo0ni` — M 0,10 390×1 · D 0,100 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-152v50u-container` — M 24,229 343×77 · D 869,228 327×73
          - css: height:73px; left:calc(71.66666666666669% - 327px / 2); position:absolute; top:calc(16400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(25700% - 77px / 2); width:343px
          - computed(M): position:absolute; top:218.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+6+91"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+7+218.5"}}}
      - **Watermark** _frame_ `.framer-1on0r0q` — M 0,10 390×1 · D 0,150 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-1dnm4no-container` — M 24,54 343×77 · D 316,360 327×73
          - css: height:73px; left:calc(33.33333333333336% - 327px / 2); position:absolute; top:calc(24600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8200% - 77px / 2); width:343px
          - computed(M): position:absolute; top:43.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+7+409"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+6+43.5"}}}
      - **Watermark** _frame_ `.framer-10ealnx` — M 0,10 390×1 · D 0,150 1440×1
        - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
        - computed(M): position:sticky; top:10px; zIndex:10
        - **Watermark** _component: Watermark_ `.framer-1f4j2l-container` — M 24,54 343×77 · D 989,556 327×73
          - css: height:73px; left:calc(80.00000000000003% - 327px / 2); position:absolute; top:calc(44200% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(8200% - 77px / 2); width:343px
          - computed(M): position:absolute; top:43.5px; zIndex:3; opacity:0.37
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+8+409"}}, "Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+9+43.5"}}}
      - **Buy button stack** _frame_ `.framer-13h1j0t` — M 0,620 390×1 · D 0,9 1440×1
        - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
        - computed(M): position:sticky; top:620px; zIndex:10
        - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
        - **Floating button** _component: Floating button_ `.framer-1a9ufat-container` — M 72,636 246×48 · D 1154,36 246×48
          - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:3; · Phone: left:50%; right:unset; top:16px
          - computed(M): position:absolute; top:16px; zIndex:3; transform:matrix(1, 0, 0, 1, -123, 0)
          - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
          - fx on Phone: in-view: enter {opacity:0} -> visible [type=spring duration=2 bounce=0.2 delay=2]; exit {opacity:0}; once=False threshold=0 | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - props: JuLpviV81=IN, 3999, INR
US, 44, USD
CA, 58, CAD
GB, 31, GBP
AU, 59, AUD
NZ, 71, NZD
SG, 54, SGD
AE, 152, AED
SA, 173, SAR
QA, 151, QAR
KW, 13, KWD
BH, 16, BHD
OM, 16, OMR
CH, 34, CHF
DE, 36, EUR
FR, 36, EUR
IT, 36, EUR
ES, 36, EUR
NL, 36, EUR
BE, 36, EUR
AT, 36, EUR
IE, 36, EUR
SE, 414, SEK
NO, 431, NOK
DK, 269, DKK
PL, 155, PLN
CZ, 885, CZK
HU, 14399, HUF
TR, 1719, TRY
JP, 6737, JPY
CN, 281, CNY
HK, 330, HKD
TW, 1459, TWD
MY, 169, MYR
TH, 1519, THB
ID, 749999, IDR
PH, 2799, PHP
ZA, 759, ZAR
KE, 5999, KES
EG, 2399, EGP
BR, 229, BRL
MX, 789, MXN
PK, 11799, PKR
BD, 5099, BDT
LK, 13999, LKR; Link=https://rzp.io/rzp/mountain; Variant=Variant 1
          - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+9+29"}}, "Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
      - **Section 1** _image_ `.framer-139e2on` — M 0,11 390×1408 · D 0,10 1440×2785
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: z-index:0
        - computed(M): zIndex:0
        - asset: `assets/images/liVQAaRjDSdoeY00NcyalGC1JA.png` (1350×900, fit fill)
        - **Content** _frame_ `.framer-eyztyl` — M 0,11 390×1408 · D 0,10 1440×2785
          - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: z-index:1
          - computed(M): zIndex:1; overflow:clip
          - **The top** _image_ `.framer-i0c579` — M 0,11 390×451 · D 0,10 1440×700
            - css: display:flex; flex-direction:column; gap:0px; height:700px; padding:10px 0px 0px 0px; position:relative; width:100%; z-index:2; · Phone: height:451px; padding:0px
            - computed(M): zIndex:2
            - asset: `assets/images/mkfwcRjo0Q4e0yChswkKfBTFN7I.png` (1697×937, fit fill)
            - **Bride and Groom's Names** _component: Bride and Groom's Names_ `.framer-rmb2bn-container` — M 0,11 390×355 · D 0,20 1440×383
              - css: height:auto; position:relative; width:100%
              - props: Name 2=Kanika; Name 1=Abhishek; Variant=Desktop
              - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+10+0+0+0+0+10+0"}}, "Phone": {"variant": "Phone"}}
          - **Starbase 1** _image_ `.framer-1pqt39g` — M 0,462 390×357 · D 0,710 1440×803
            - css: height:803px; position:relative; width:100%; z-index:1; · Phone: height:357px; z-index:0
            - computed(M): zIndex:0
            - asset: `assets/images/liVQAaRjDSdoeY00NcyalGC1JA.png` (1350×900, fit fill)
          - **Hotel** _frame_ `.framer-wpigon` — M 30,656 308×232 · D 210,1053 904×682
            - css: aspect-ratio:1.3248031496062993 / 1; height:auto; left:149px; position:absolute; top:1043px; width:904px; z-index:2; · Phone: left:31px; top:645px; width:308px
            - computed(M): position:absolute; top:645px; zIndex:2; transform:matrix(1, 0, 0, 1, -0.813895, 0)
            - fx: loop: to {x:84} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
            - fx on Phone: appear(on load, optimized): {opacity:0.001, y:18} -> {identity} [type=spring duration=3 bounce=0.2 delay=0] | loop: to {x:-18} [type=tween duration=3.8 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
          - **Hot air balloon + jotti** _frame_ `.framer-1jyzb6c` — M -18,408 367×511 · D 50,583 786×832
            - css: height:832px; left:37px; position:absolute; top:593px; width:786px; z-index:1; · Phone: height:511px; left:-17px; top:398px; width:367px
            - computed(M): position:absolute; top:398px; zIndex:1; transform:matrix(1, 0, 0, 1, -1.33525, -0.632488)
            - fx: loop: to {x:16, y:-24} [type=tween duration=3.5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
            - fx on Phone: appear(on load, optimized): {x:-21, y:83} -> {identity} [type=spring duration=6 bounce=0.2 delay=0] | loop: to {x:-19, y:-9} [type=tween duration=3.5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
          - **The moon** _image_ `.framer-1ccl2wx` — M 167,805 200×206 · D 976,1460 362×380
            - css: aspect-ratio:0.9535864978902954 / 1; height:auto; position:absolute; right:102px; top:1450px; width:362px; z-index:1; · Phone: left:184px; right:unset; top:810px; width:166px
            - computed(M): position:absolute; top:810px; zIndex:1; transform:matrix(0.976384, 0.216042, -0.216042, 0.976384, 0, 0)
            - asset: `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` (1130×1185, fit fill)
            - fx: loop: to {rotate:10} [type=tween duration=3 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: loop: to {rotate:19} [type=tween duration=3 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Star base 3** _image_ `.framer-15u9y2l` — M -33,1119 456×300 · D -122,1513 1685×1282
            - css: height:1282px; position:relative; width:117%; z-index:0; · Phone: height:300px; z-index:-1
            - computed(M): zIndex:-1
            - asset: `assets/images/B9rNrlRBfXrORwzfHvYWhPDX1Y.png` (1350×900, fit fill)
          - **Star base (Phone)** _image_ `.framer-1k80ww9` — M -33,819 456×300 · D – · hidden on Desktop,Tablet
            - css: height:300px; position:relative; width:117%; z-index:-1
            - computed(M): zIndex:-1
            - asset: `assets/images/B9rNrlRBfXrORwzfHvYWhPDX1Y.png` (1350×900, fit fill)
          - **Hills** _image_ `.framer-ugi89b` — M -60,994 510×484 · D -99,1590 1640×1556
            - css: aspect-ratio:1.0538888888888889 / 1; height:auto; left:-99px; position:absolute; right:-101px; top:1580px; z-index:1; · Phone: left:-60px; right:-60px; top:983px
            - computed(M): position:absolute; top:983px; zIndex:1
            - asset: `assets/images/UN1gFmlTxQh3vQN5XLotZTdM.png` (3269×3090, fit fill)
            - fx: loop: to {y:18} [type=tween duration=5.6 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Tree (left side) ** _frame_ `.framer-b2lg7r` — M -417,445 743×1078 · D -904,529 1651×2395
            - css: aspect-ratio:0.6892116182572614 / 1; height:auto; left:-888px; position:absolute; top:519px; width:1651px; z-index:1; · Phone: left:-412px; top:434px; width:743px
            - computed(M): position:absolute; top:434px; zIndex:1; transform:matrix(1, 0, 0, 1, -4.87502, 0)
            - fx: loop: to {x:-33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {x:-65} -> {identity} [type=spring duration=2.5 bounce=0.2 delay=0] | loop: to {x:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Tree (right side) (desktop)** _frame_ `.framer-9hg1xy` — M 42,330 736×1083 · D 717,483 1561×2297
            - css: aspect-ratio:0.679520697167756 / 1; height:auto; position:absolute; right:-822px; top:473px; width:1561px; z-index:1; · Phone: right:-386px; top:319px; width:736px
            - computed(M): position:absolute; top:319px; zIndex:1; transform:matrix(1, 0, 0, 1, 1.94465, 0)
            - fx: loop: to {x:33} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {x:102} -> {identity} [type=spring duration=5 bounce=0.2 delay=0] | loop: to {x:4} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Shiva** _frame_ `.framer-1f80wvp` — M -21,272 432×343 · D 313,388 815×646
            - css: aspect-ratio:1.261127596439169 / 1; height:auto; left:50%; position:absolute; top:383px; width:815px; z-index:1; · Phone: top:266px; width:432px
            - computed(M): position:absolute; top:266px; zIndex:1; transform:matrix(1, 0, 0, 1, -216, -4.87502)
            - fx: appear(on load, optimized): {y:-100} -> {identity} [type=spring duration=3 bounce=0.2 delay=0]
            - fx: loop: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
            - fx on Phone: appear(on load, optimized): {scale:1.3, y:-10} -> {identity} [type=spring duration=3 bounce=0.2 delay=0] | loop: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - **Leaves - Right** _frame_ `.framer-1637jij` — M 197,311 250×198 · D 732,367 724×574
            - css: aspect-ratio:1.261127596439169 / 1; height:auto; position:absolute; right:-16px; top:350px; width:724px; z-index:1; · Phone: gap:10px; right:-57px; top:297px; width:250px
            - computed(M): position:absolute; top:297px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, 3.16487)
            - fx: appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0]
            - fx: loop: to {y:14} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0] | loop: to {y:10} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Leaves - Left** _frame_ `.framer-hhczno` — M -57,311 250×198 · D 12,367 724×574
            - css: aspect-ratio:1.261127596439169 / 1; gap:10px; height:auto; left:12px; position:absolute; top:350px; width:724px; z-index:1; · Phone: left:-57px; top:297px; width:250px
            - computed(M): position:absolute; top:297px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, 3.16487)
            - fx: appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0]
            - fx: loop: to {y:14} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {y:-70} -> {identity} [type=spring duration=5 bounce=0.2 delay=0] | loop: to {y:10} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Paper border right** _image_ `.framer-10ov673` — M 318,-10 72×1422 · D 1310,228 130×2568
            - css: aspect-ratio:0.05063291139240506 / 1; height:auto; position:absolute; right:0px; top:218px; width:130px; z-index:1; · Phone: top:-21px; width:72px
            - computed(M): position:absolute; top:-21px; zIndex:1
            - asset: `assets/images/EdEFe6n6lZU38I3Q3QjTMt9iEY.png` (137×2685, fit fill)
          - **Big leaves - R** _frame_ `.framer-34w19m` — M 258,348 278×251 · D 923,291 823×744
            - css: aspect-ratio:1.1068601583113455 / 1; height:auto; position:absolute; right:-306px; top:286px; width:823px; z-index:1; · Phone: right:-146px; top:340px; width:278px
            - computed(M): position:absolute; top:340px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, -3.1681)
            - fx: appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0]
            - fx: loop: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0] | loop: to {y:-10} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **Paper border left** _image_ `.framer-zs4ph6` — M 0,-21 72×1433 · D 0,193 130×2587
            - css: aspect-ratio:0.05026061057334326 / 1; height:auto; left:0px; position:absolute; top:183px; width:130px; z-index:1; · Phone: top:-32px; width:72px
            - computed(M): position:absolute; top:-32px; zIndex:1
            - asset: `assets/images/LjMVHbCtoHm46EvfNtJa0PczbLw.png` (121×2686, fit fill)
          - **G - Vector (left)** _image_ `.framer-1bxw18n` — M -26,1240 150×182 · D -60,2376 361×438
            - css: aspect-ratio:0.8237410071942446 / 1; height:auto; left:-60px; position:absolute; top:2366px; width:361px; z-index:1; · Phone: left:-26px; top:1229px; width:150px
            - computed(M): position:absolute; top:1229px; zIndex:1
            - asset: `assets/images/O8OgsmAHClxaPrCg7jS8lEFVO8E.png` (458×518, fit fill)
          - **Big leaves - L** _frame_ `.framer-qv860g` — M -146,348 278×251 · D -312,291 823×744
            - css: aspect-ratio:1.1068601583113455 / 1; height:auto; left:-312px; position:absolute; top:286px; width:823px; z-index:1; · Phone: gap:10px; left:-146px; top:340px; width:278px
            - computed(M): position:absolute; top:340px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, -3.16487)
            - fx: appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0]
            - fx: loop: to {y:-10} [type=tween duration=4 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
            - fx on Phone: appear(on load, optimized): {y:-200} -> {identity} [type=spring duration=6 bounce=0.2 delay=0] | loop: to {y:-10} [type=tween duration=5 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - **G - vector (right)** _image_ `.framer-1a5z692` — M 266,1240 150×182 · D 1139,2387 361×408
            - css: aspect-ratio:0.8841698841698842 / 1; height:auto; position:absolute; right:-60px; top:2377px; width:361px; z-index:1; · Phone: height:182px; right:-26px; top:1229px; width:150px
            - computed(M): position:absolute; top:1229px; zIndex:1
            - asset: `assets/images/LGk7fDm17zukhruB2ql24Jgzaq0.png` (458×518, fit fill)
          - **Bottom flowers** _image_ `.framer-tb9nk2` — M -414,1333 1219×88 · D -429,2648 2299×165
            - css: aspect-ratio:13.911764705882353 / 1; height:auto; left:-429px; position:absolute; right:-430px; top:2638px; z-index:2; · Phone: left:-414px; right:-415px; top:1322px
            - computed(M): position:absolute; top:1322px; zIndex:2
            - asset: `assets/images/FZrF0IYCyry5YbaC0YGwqR4xmrU.png` (1892×136, fit fill)
          - **Ganesha ji (left)** _image_ `.framer-mxb0af` — M -10,1252 120×180 · D -20,2423 287×390
            - css: height:390px; left:-20px; position:absolute; top:2413px; width:287px; z-index:2; · Phone: height:180px; left:-10px; top:1241px; width:120px
            - computed(M): position:absolute; top:1241px; zIndex:2
            - asset: `assets/images/yjx8LdCZh3g7FOCG3NXovDQMCL4.png` (352×528, fit fill)
          - **Ganesha ji (right)** _image_ `.framer-n94lqy` — M 280,1252 120×180 · D 1178,2423 287×390
            - css: height:390px; position:absolute; right:-25px; top:2413px; width:287px; z-index:2; · Phone: height:180px; right:-10px; top:1241px; width:120px
            - computed(M): position:absolute; top:1241px; zIndex:2
            - asset: `assets/images/UqYB865gcmj8qfTeafdMPsbmoFs.png` (352×528, fit fill)
          - **Om ** _image_ `.framer-16cctct` — M 142,1309 106×118 · D 613,2580 215×240
            - css: aspect-ratio:0.8970588235294118 / 1; height:auto; left:50%; position:absolute; top:2570px; width:215px; z-index:2; · Phone: top:1298px; width:106px
            - computed(M): position:absolute; top:1298px; zIndex:2; transform:matrix(1, 0, 0, 1, -53, 0)
            - asset: `assets/images/HvPxJF5tlETfDdKrl00JuLQppA.png` (305×340, fit fill)
            - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - **Section 2** _frame_ `.framer-vp0bm4` — M 0,1419 390×4791 · D 0,2795 1440×3158
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
        - computed(M): zIndex:1; overflow:clip
        - **Content** _image_ `.framer-9412jb` — M 0,1419 390×4791 · D 0,2795 1440×3158
          - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px 0px 363px 0px; position:relative; width:100%; z-index:0; · Phone: padding:0px 0px 95px 0px
          - computed(M): zIndex:0
          - asset: `assets/images/SPr0bvMk9Lu3lQOpXzLoknBPaJo.png` (1596×4794, fit fill)
          - **Invite** _frame_ `.framer-1qycoz3` — M 0,1419 390×1078 · D 0,2795 1440×1629
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:101px 0px 100px 0px; position:relative; width:100%; z-index:1; · Phone: padding:59px 0px 0px 0px
            - computed(M): zIndex:1; overflow:clip
            - **Mantra** _component: Mantra_ `.framer-1mrjyuk-container` — M 133,1478 124×23 · D 658,2896 124×23
              - css: height:auto; position:relative; width:124px
              - props: Mantra=ॐ श्री गणेशाय नम

              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+0+59+0"}}}
            - **Ganesha ji** _image_ `.framer-1qehb46` — M 128,1511 134×134 · D 637,2929 166×166
              - css: aspect-ratio:1 / 1; height:auto; position:relative; width:166px; · Phone: width:134px
              - asset: `assets/images/PyU8hByuFeV32eoPq4qDye3jQ18.png` (417×418, fit fill)
            - **Family names** _component: Family names_ `.framer-96zptf-container` — M 0,1655 390×206 · D 0,3105 1440×256
              - css: height:auto; position:relative; width:100%
              - props: Parents=Mrs. Reena & Mr. Rajiv Kapoor; Variant=Desktop + tablet; Grandparents=Smt. Lata Devi & Sm. Kamal Kapoor; Blessing of=With the heavenly blessings of 
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **(unnamed)** _frame_ `.framer-emeao1` — M 0,1871 390×163 · D 0,3371 1440×116
              - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:163px
              - computed(M): overflow:clip
              - **INVITE** _text_ `.framer-117qzko` — M 66,1894 258×116 · D 559,3371 323×116
                - css: height:116px; position:relative; width:auto
                - text: “INVITE” — font(M): Cormorant Infant 80px/96px w400 ls normal #ac9545 — font(D): Cormorant Infant 100px/70px w400 ls normal #ac9545
            - **You to join us in the wedding celebrations of** _text_ `.framer-1xsdkt9` — M -27,2044 445×20 · D 498,3497 445×30
              - css: height:auto; position:relative; width:445px
              - text: “You to join us in the wedding celebrations of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #ac9545
            - **Couple's names 2** _component: Couple's names 2_ `.framer-1wz8q9m-container` — M 0,2074 390×233 · D 0,3537 1440×568
              - css: height:auto; position:relative; width:100%
              - props: Name 1=Abhishek; Name 2=Kanika; Variant=Desktop and tablet
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Family names 2** _component: Family names 2_ `.framer-180sx8m-container` — M 0,2317 390×180 · D 0,4114 1440×210
              - css: height:auto; position:relative; width:100%
              - props: Relation=Daughter of; Parents=Mrs. Shalini & Mr. Aakash Mittal,; Variant=Desktop + tablet
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **The moon** _image_ `.framer-1qi7tcr` — M -89,1584 222×233 · D -170,3144 528×554
            - css: aspect-ratio:0.9535864978902954 / 1; height:auto; left:-170px; position:absolute; top:349px; width:528px; z-index:1; · Phone: left:-89px; top:165px; width:222px
            - computed(M): position:absolute; top:165px; zIndex:1
            - asset: `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` (1130×1185, fit fill)
          - **Hot air balloon + jotti** _image_ `.framer-1noxxhl` — M 215,1409 345×480 · D 1019,2771 690×730
            - css: height:730px; position:absolute; right:-269px; top:-24px; width:690px; z-index:1; · Phone: height:480px; right:-170px; top:-10px; width:345px
            - computed(M): position:absolute; top:-10px; zIndex:1
            - asset: `assets/images/LQC5ElMk4rqJ4rtBP5vF6B4.png` (2842×2846, fit fit, pos center center)
          - **Hotel** _image_ `.framer-1mbm3vh` — M 249,1765 231×174 · D 1088,3388 542×409
            - css: aspect-ratio:1.3248031496062993 / 1; height:auto; position:absolute; right:-190px; top:593px; width:542px; z-index:2; · Phone: right:-90px; top:346px; width:231px
            - computed(M): position:absolute; top:346px; zIndex:2
            - asset: `assets/images/wKiH01QNP8DMVItVBJyF9tbg.png` (2892×2078, fit fill)
          - **Event Cards** _frame_ `.framer-1qb2nt1` — M 0,2497 390×3618 · D 0,4424 1440×1166
            - css: display:flex; flex-direction:row; gap:60px 10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: flex-direction:column
            - computed(M): overflow:clip
            - **Event Card 2** _component: Event Card 2_ `.framer-1mb953l-container` — M -19,2497 429×553 · D 67,4424 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/yNeMJ3XWsMsSoStbhfEnKuV0.png; Venue=The Savoy, Mussoorie; Date=Friday, March 7th 2026; Time=6pm Onwards; Event=Mehendi
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+0"}}}
            - **Event Card 2** _component: Event Card 2_ `.framer-68xp2y-container` — M -19,3110 429×553 · D 506,4424 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/q06YGCStDPz1XyP6VJhYfoPp5w8.png; Venue=The Savoy, Mussoorie; Date=Friday, March 8th 2026; Time=6pm Onwards; Event=Haldi
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+613"}}}
            - **Event Card 2** _component: Event Card 2_ `.framer-1l21y3k-container` — M -19,3723 429×553 · D 945,4424 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/GSbqcDKqnrwlakZFBrW7dNukUr8.png; Venue=The Savoy, Mussoorie; Date=Friday, March 8th 2026; Time=6pm Onwards; Event=Cocktail
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+1226"}}}
            - **Event Card 2** _component: Event Card 2_ `.framer-1dbc3nq-container` — M -19,4336 429×553 · D 67,5037 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/UrvYrWOHdNQYDDGmVMsVSKysPBk.png; Venue=The Savoy, Mussoorie; Date=Friday, March 9th 2026; Time=6pm Onwards; Event=Pre-Wedding
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+1839"}}}
            - **Event Card 2** _component: Event Card 2_ `.framer-1mud1wr-container` — M -19,4949 429×553 · D 506,5037 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/eA9goNWysRXKpdvsAU4PsytxrKg.png; Venue=The Savoy, Mussoorie; Date=Friday, March 10th 2026; Time=6pm Onwards; Event=Shaadi
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+2452"}}}
            - **Event Card 2** _component: Event Card 2_ `.framer-tnr6m4-container` — M -19,5562 429×553 · D 945,5037 429×553
              - css: height:auto; position:relative; width:auto
              - props: Image=assets/images/9pEmEhJuFoKRIlxeoHts3mi4.png; Venue=The Savoy, Mussoorie; Date=Friday, March 11th 2026; Time=6pm Onwards; Event=Reception
              - props by breakpoint: {"Phone": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+1419+0+0+0+1571+0+3065"}}}
      - **Section 3** _frame_ `.framer-msu6hn` — M 0,6210 390×2542 · D 0,5953 1440×2309
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:2542px
        - **Content** _image_ `.framer-ymki7g` — M 0,6210 390×2576 · D 0,5953 1440×2309
          - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px 0px 100px 0px; position:relative; width:100%
          - asset: `assets/images/gBnMB6ghHljVUqx9JmFOWkp7Yh4.png` (1605×5698, fit fill)
          - **CTA - Location** _component: CTA_ `.framer-1u5i8a9-container` — M -267,6210 924×924 · D 413,6040 614×614
            - css: height:614px; left:calc(50.00000000000002% - 614px / 2); position:absolute; top:calc(17.070409780393955% - 614px / 2); width:614px; z-index:1; · Phone: height:924px; left:unset; position:relative; top:unset; width:924px
            - computed(M): zIndex:1
            - props: Location=missingpiecedesign.com; Variant=CTA - Desktop
            - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+7628+0+0+196.14"}}, "Phone": {"variant": "CTA - Phone"}}
          - **Meet the...** _frame_ `.framer-ocgc8g` — M 0,7134 390×621 · D 0,5953 1440×1312
            - css: display:flex; flex-direction:column; gap:35px; height:min-content; padding:751px 0px 0px 0px; position:relative; width:100%; · Phone: padding:39px 25px 39px 25px
            - computed(M): overflow:clip
            - **Hearts** _image_ `.framer-1ml5i5u` — M 149,7173 93×93 · D 674,6704 93×93
              - css: aspect-ratio:1 / 1; height:auto; position:relative; width:93px
              - asset: `assets/images/NmVSVg1aTrcYbgmRoP9eOE9gpw.png` (372×372, fit stretch, pos center center)
            - **MEET THE** _text_ `.framer-walyxp` — M -44,7301 479×36 · D 481,6832 479×36
              - css: height:auto; position:relative; width:479px
              - text: “MEET THE” — font(M): Cormorant 30px/36px w400 ls 5.7px #0c4860
            - **Bride & Groom** _text_ `.framer-w4fv6e` — M -44,7372 479×144 · D 481,6903 479×192
              - css: height:auto; position:relative; width:479px
              - text: “Bride & Groom” — font(M): Cormorant Upright 90px/72px w400 ls normal #0c4860 — font(D): Cormorant Upright 120px/96px w400 ls normal #0c4860
            - **Couple's message** _component: Couple's message_ `.framer-1ial3d5-container` — M 25,7551 340×165 · D 395,7130 650×135
              - css: height:135px; position:relative; width:650px; · Phone: height:165px; width:100%
              - props: Message=We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding functions.; Variant=Desktop + tablet
              - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+7628+0+0+0+0+868+858"}}, "Phone": {"variant": "Phone"}}
          - **Wedding shoot** _component: Pendant_ `.framer-q56cn-container` — M -270,7755 931×931 · D 272,7265 897×897
            - css: height:897px; position:relative; width:897px; · Phone: height:931px; width:931px
            - props: Variant=Desktop
            - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+7628+0+0+0+1861"}}, "Phone": {"variant": "Phone"}}
      - **Section 4** _frame_ `.framer-82chy7` — M 0,8752 390×2728 · D 0,8262 1440×1730
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
        - **Content** _image_ `.framer-16l2pdg` — M 0,8752 390×2728 · D 0,8262 1440×1730
          - css: display:flex; flex-direction:column; gap:0px; height:1730px; padding:0px; position:relative; width:100%; · Phone: gap:60px; height:2728px
          - asset: `assets/images/bsMApjuWNtSH6ZoQiKsathtFI.png` (1349×1808, fit fill)
          - **CTA 2 - WhatsApp link** _component: CTA 2_ `.framer-h9jnkx-container` — M -267,8752 924×924 · D 413,8312 614×614
            - css: height:614px; left:calc(50.00000000000002% - 614px / 2); position:absolute; top:calc(20.63583815028904% - 614px / 2); width:614px; z-index:1; · Phone: height:924px; left:unset; position:relative; top:unset; width:924px
            - computed(M): zIndex:1
            - props: WhatsApp=https://wa.me/91XXXXXXXXXX; Variant=Desktop
            - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+10486+0+0+50.7806"}}, "Phone": {"variant": "Phone"}}
          - **(unnamed)** _frame_ `.framer-1mus9pp` — M 0,9736 390×1696 · D 0,8262 1440×1483
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:900px 0px 0px 0px; position:relative; width:100%; · Phone: height:1696px; padding:0px
            - computed(M): overflow:clip
            - **Things to know - Title** _frame_ `.framer-11s4ua7` — M 0,9736 390×376 · D 0,9162 1440×368
              - css: display:flex; flex-direction:column; gap:14px; height:368px; padding:0px; position:relative; width:100%; · Phone: gap:0px; height:min-content; padding:0px 40px 0px 40px; z-index:2
              - computed(M): zIndex:2
              - **?** _image_ `.framer-p74rlv` — M 154,9736 82×82 · D 671,9059 98×98
                - css: aspect-ratio:1 / 1; height:auto; position:relative; width:98px; · Phone: width:82px
                - asset: `assets/images/BS00HRHT5NWobvzo4WjW9UA763g.png` (380×380, fit fill)
              - **Thing to know** _text_ `.framer-1f66h6j` — M 40,9818 310×153 · D 432,9171 576×224
                - css: height:224px; position:relative; width:100%; · Phone: height:153px
                - text: “Things to know” — font(M): Cormorant Infant 60px/66px w400 ls normal #f6e1bb — font(D): Cormorant Infant 100px/110px w400 ls normal #f6e1bb
              - **Message** _text_ `.framer-ejawci` — M 40,9971 310×141 · D 295,9409 850×224
                - css: height:224px; position:relative; width:100%; · Phone: height:141px
                - text: “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.” — font(M): Cormorant Infant 20px/22px w400 ls normal #f6e1bb — font(D): Cormorant Infant 30px/33px w400 ls normal #f6e1bb
            - **Information** _frame_ `.framer-d4pr6f` — M 0,10122 390×817 · D 0,9540 1440×205
              - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:32px 0px 32px 0px; position:relative; width:100%; · Phone: flex-direction:column; gap:159px; height:817px; padding:80px 0px 32px 0px; z-index:2
              - computed(M): zIndex:2
              - **Thing to know - Info** _component: Thing to know - Info_ `.framer-1nj4rec-container` — M 79,10202 233×141 · D 239,9572 233×141
                - css: height:141px; position:relative; width:233px
                - props: Info=While posting photos on social media please use the hashtag - #BadriKiDulhania; Title=Hashtag; Variant=Desktop
                - props by breakpoint: {"Phone": {"variant": "Phone"}}
              - **Thing to know - Info** _component: Thing to know - Info_ `.framer-1xff4wo-container` — M 79,10502 233×141 · D 482,9572 233×141
                - css: height:141px; position:relative; width:233px
                - props: Info=It will be mostly cloudy with temperature reaching up to 22 degrees at the venue; Title=Weather; Icon=assets/images/LAJ3Nftw1I9tvsShsVZHFUHMx0.png; Variant=Desktop
                - props by breakpoint: {"Phone": {"variant": "Phone"}}
              - **Thing to know - Info** _component: Thing to know - Info_ `.framer-1kxq51h-container` — M 79,10802 233×141 · D 725,9572 233×141
                - css: height:141px; position:relative; width:233px
                - props: Info=We recommend the nearby lodge called Amba Valley near the venue for the staff members; Title=Staff; Icon=assets/images/OWWpRVBrRQT2vkpfH6ZbEHaSso.png; Variant=Desktop
                - props by breakpoint: {"Phone": {"variant": "Phone"}}
              - **Thing to know - Info** _component: Thing to know - Info_ `.framer-u4x4j1-container` — M 79,11102 233×141 · D 968,9572 233×141
                - css: height:141px; position:relative; width:233px
                - props: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/blObjK2qRN76PYOc8kI9PKAl2e8.png; Variant=Desktop
                - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **Footer** _frame_ `.framer-105zzlt` — M 0,11480 390×1168 · D 0,9992 1440×1193
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
        - **Content** _image_ `.framer-ycacil` — M 0,11480 390×1168 · D 0,9992 1440×1193
          - css: display:flex; flex-direction:column; gap:0px; height:1193px; padding:300px 0px 0px 0px; position:relative; width:100%; · Phone: height:1168px
          - asset: `assets/images/uHJCRyTJO5bFnINnfmo5GFo0sQ.png` (1349×1808, fit fill)
          - **CTA 3 - Instagram** _component: CTA 3_ `.framer-1l046i8-container` — M -266,11303 924×924 · D 413,10042 614×614
            - css: height:614px; left:calc(50.00000000000002% - 614px / 2); position:absolute; top:50px; width:614px; z-index:1; · Phone: height:924px; left:-266px; right:-268px; top:-177px; width:unset
            - computed(M): position:absolute; top:-177px; zIndex:1
            - props: Link=missingpiecedesign.com; Variant=Desktop + tablet
            - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+12216+0+0+0"}}, "Phone": {"variant": "Phone"}}
          - **(unnamed)** _frame_ `.framer-14m6es5` — M 0,11780 390×1140 · D 0,10292 1440×1044
            - css: display:flex; flex-direction:column; gap:39px; height:374px; padding:600px 0px 444px 0px; position:relative; width:100%; z-index:1; · Phone: height:1140px; padding:480px 20px 444px 20px
            - computed(M): zIndex:1; mixBlendMode:multiply
            - **(unnamed)** _frame_ `.framer-f5ej2j` — M 20,12213 350×181 · D 0,10789 1440×77
              - css: display:flex; flex-direction:column; gap:3px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:41px
              - **Title** _text_ `.framer-1b8mzo3` — M 20,12213 350×106 · D 0,10789 1440×40
                - css: height:auto; position:relative; width:100%
                - text: “The countdown begins” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #44139b — font(D): Cormorant Upright 40px/40.04px w400 ls normal #44139b
              - **Countdown** _code-component: Countdown_ `.framer-lpl8ib-container` — M 118,12360 155×34 · D 643,10832 155×34
                - css: height:auto; position:relative; width:auto
                - props: color=rgb(68, 19, 155); Date=2026-03-10T00:00:00.000Z; Style={"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "…; font={"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 5…; Label=rgb(68, 19, 155); UTC=0
                - props by breakpoint: {"Phone": {"labelColor": "rgb(68, 17, 123)"}}
            - **Family message** _component: Family message_ `.framer-1k1j90h-container` — M 20,12433 350×34 · D 511,10905 418×34
              - css: height:34px; position:relative; width:418px; · Phone: width:100%
              - props: Message=Mittal family is excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ; Variant=Desktop + tablet
              - props by breakpoint: {"Tablet": {"y": {"$expr": "(componentViewport?.y||0)+0+200+0+0+12216+0+0+300+0+550+-13.3"}}, "Phone": {"variant": "Phone"}}
            - **(unnamed)** _frame_ `.framer-wjiunu` — M 20,12506 350×17 · D 0,10978 1440×17
              - css: display:flex; flex-direction:row; gap:44px; height:min-content; padding:0px; position:relative; width:100%
              - computed(M): overflow:clip
              - **Copyright** _text_ `.framer-1bs5w4p` — M 140,12506 110×17 · D 665,10978 110×17
                - css: height:auto; position:relative; width:auto
                - text: “© Missing Piece 2025” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #44139b

## Components used (internal layer trees)

### withoutFramerUI — code · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/ARSCASCs3P87M8ILZHgl/N7RR1xOegaoAjsjuts7D/Combines.js`
- code component (see source)

### CTA — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/bwVDTxuBSmffXptcChRc/CXJtMSGOQEFShKBdkusD/GIpJshyu2.js`
- variants: CTA - Desktop (`AD4OFSl8W`), CTA - Phone (`Hkr_qJ0Y2`)
- editable props: Location: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **CTA - Desktop** _frame_ `.framer-17fhq4r` — M -267,6210 924×924 · D 413,6040 614×614
    - **(unnamed)** _image_ `.framer-1rfoo3n` — M – · D 288,5915 864×864
      - asset: `assets/images/j8rC7lVmTCtjwjX0xagtMTxz38.png` (2168×2168, fit fill)
      - fx: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}
      - fx: loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
    - **(unnamed)** _image_ `.framer-1xbqr8h` — M – · D 485,6111 471×471
      - asset: `assets/images/gpuyLKzQFz8PbRrE1RR3LfnRWw.png` (1814×1814, fit fill)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **(unnamed)** _frame_ `.framer-1x47j3y` — M – · D 560,6326 321×152
      - fx: transformTemplate: {'$ref': 'transformTemplate2', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}
      - **See the route** _text_ `.framer-h9wqbf` — M – · D 560,6326 321×64
        - text: “See the / route” — font(D): Cormorant Upright 50px/32px w400 ls normal #ac9545
      - **Click to open the map** _text_ `.framer-45zct4` — M – · D 635,6400 170×20
        - text: “Click to open the map” — font(D): Cormorant 17px/20.4px w400 ls normal #ac9545
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-okxxtm` — M – · D 698,6431 45×48
        - asset: `assets/images/FMx33N0QNZEN9o98413jFSazlw.png` (585×586, fit fill)
        - link: {'$ref': 'Q8mzaMJPJ'}
    - **(unnamed)** _image_ `.framer-1lf3cb8` — M -449,6027 1288×1288 · D –
      - computed(M): transform:matrix(-0.577894, -0.816112, 0.816112, -0.577894, 0, 0)
      - asset: `assets/images/j8rC7lVmTCtjwjX0xagtMTxz38.png` (2168×2168, fit fill)
      - fx: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}
      - fx: loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
    - **(unnamed)** _image_ `.framer-cerns0` — M -163,6314 716×716 · D –
      - computed(M): position:absolute; top:104px; zIndex:1; transform:matrix(1, 0, 0, 1, -358, 0)
      - asset: `assets/images/gpuyLKzQFz8PbRrE1RR3LfnRWw.png` (1814×1814, fit fill)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
    - **(unnamed)** _frame_ `.framer-e2j74m` — M -114,6651 617×245 · D –
      - computed(M): position:absolute; top:563.625px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, -122.297)
      - fx: transformTemplate: {'$ref': 'transformTemplate3', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
      - **See the route** _text_ `.framer-1q2lvqg` — M 34,6651 321×90 · D –
        - text: “See the / route” — font(M): Cormorant Upright 70px/44.8px w400 ls normal #ac9545
      - **Click to open the map** _text_ `.framer-16ybz0w` — M 63,6759 263×24 · D –
        - text: “Click to open the map” — font(M): Cormorant 20px/24px w400 ls normal #ac9545
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-affitz` — M 151,6802 88×93 · D –
        - asset: `assets/images/FMx33N0QNZEN9o98413jFSazlw.png` (585×586, fit fill)

### CTA 2 — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CmKxT0DaxzhbLgJY2wAL/H2fgcZoxQOnYI2vo6MxD/zGcOoJ4TF.js`
- variants: Desktop (`mGwaLAHxf`), Phone (`A8vBviT_L`)
- editable props: WhatsApp: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-z4jdiw` — M -267,8752 924×924 · D 413,8312 614×614
    - **(unnamed)** _image_ `.framer-lh7shp` — M -424,8595 1238×1238 · D 289,8189 861×861
      - computed(M): transform:matrix(-0.896461, 0.443122, -0.443122, -0.896461, 0, 0)
      - asset: `assets/images/hs1j6Q8y9Mo9x9ueuW8MFIfK4.png` (2168×2168, fit fill)
      - fx: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}
      - fx: loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
    - **CTA 2** _image_ `.framer-j9782a` — M -163,8856 716×716 · D 485,8383 471×471
      - computed(M): position:absolute; top:104px; zIndex:1
      - asset: `assets/images/KBiow1jmaeWHazxshSNGQ08lvw.png` (1814×1814, fit fill)
    - **(unnamed)** _frame_ `.framer-1xft30i` — M -114,9181 617×232 · D 566,8588 307×172
      - computed(M): position:absolute; top:545.156px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, -116)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
      - **See the route** _text_ `.framer-ar81eq` — M 25,9181 339×84 · D 559,8588 321×84
        - text: “Looking forward to see you” — font(M): Cormorant Upright 50px/42px w400 ls normal #0c4860
      - **Click to open the map** _text_ `.framer-1sspnsl` — M 92,9283 206×24 · D 635,8682 170×20
        - text: “Click the link to RSVP / Click the link to RSVP” — font(M): Cormorant 20px/24px w400 ls normal #0c4860 — font(D): Cormorant 17px/20.4px w400 ls normal #0c4860
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-1jq6d6d` — M 146,9325 97×88 · D 697,8713 45×48
        - asset: `assets/images/GUNxHDQlW7tXOiQkxIgQNaqyQVw.png` (512×512, fit fill)
        - link: {'$ref': 'Sgtzk03RS'}

### Couple's names 2 — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CnBJCRh4y62r4xwm4BFt/g9wEad5QhuKhzioyLrrq/A0vD4GNIg.js`
- variants: Desktop and tablet (`Bnj3QwWfw`), Phone (`JFMepYUnJ`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop and tablet** _frame_ `.framer-473guh` — M 0,2074 390×233 · D 0,3537 1440×568
    - **Aaditya** _text_ `.framer-j2zb48` — M 73,2074 243×89 · D 459,3537 521×210
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 70px/133.07px w400 ls normal #ac9545 — font(D): Cormorant Upright 150px/285.15px w400 ls normal #ac9545
    - **&** _text_ `.framer-rwnq7h` — M 169,2163 53×77 · D 661,3747 117×172
      - text: “& / &” — font(M): Cormorant Upright 70px/77px w400 ls normal #ac9545 — font(D): Cormorant Upright 156px/171.6px w400 ls normal #ac9545
    - **Veera** _text_ `.framer-1jpgzjj` — M 98,2240 193×67 · D 513,3918 414×186
      - text: “Kanika / Kanika” — font(M): Cormorant 70px/42.07px w400 ls normal #ac9545 — font(D): Cormorant 150px/90.15px w400 ls normal #ac9545

### Bride and Groom's Names — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/huvah29N4LJKvjIGNw7z/jex59MKsdB993grhxxSW/lc2fnjqyN.js`
- variants: Desktop (`eKCA4T8lZ`), Phone (`Zx5bPYaEe`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1ma1fvn` — M 0,11 390×355 · D 0,20 1440×383
    - **Abhishek** _text_ `.framer-5iacuh` — M -46,11 483×153 · D 479,20 483×153
      - text: “Jatin / Jatin” — font(M): Cormorant Infant 55px/203.5px w400 ls normal #ac9545 — font(D): Cormorant Infant 80px/272px w400 ls normal #ac9545
    - **weds** _text_ `.framer-1on53wh` — M 46,164 298×49 · D 571,173 298×77
      - text: “weds / weds” — font(M): Cormorant Unicase 30px/0.03px w400 ls normal #ac9545 — font(D): Cormorant Unicase 53px/111.3px w400 ls normal #ac9545
    - **Kanika** _text_ `.framer-1lqcbbb` — M -113,213 616×153 · D 412,250 616×153
      - text: “Divya / Divya” — font(M): Cormorant Upright 55px/0.055px w400 ls normal #ac9545 — font(D): Cormorant Upright 80px/96px w400 ls normal #ac9545

### Thing to know - Info — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/j17ZvLEuUOLpG3DscbGt/0RwGY2bVMiVMbaDaXheE/JzSnxiEfg.js`
- variants: Desktop (`kPIhmdw4I`), Phone (`XA4eR62mg`)
- editable props: Icon: ResponsiveImage; Title: String = “Hashtag”; Info: String = “While posting photos on social media please use the hashtag ”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-2tsn7j` — M 79,10202 233×141 · D 239,9572 233×141
    - **(unnamed)** _frame_ `.framer-1bsco9d` — M 95,10202 200×141 · D 256,9572 200×141
      - **ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1** _image_ `.framer-z6hue0` — M 136,10141 119×119 · D 320,9555 71×71
      - **Hashtag** _text_ `.framer-1lvn14u` — M 32,10269 327×71 · D 239,9634 234×38
        - text: “Hashtag / Hashtag” — font(M): Cormorant Upright 59px/70.8px w400 ls normal #f6e1bb — font(D): Cormorant Upright 32px/38.4px w400 ls normal #f6e1bb
      - **#BadriKiDulhania** _text_ `.framer-19m167k` — M 95,10349 200×54 · D 256,9680 200×50
        - text: “While posting photos on social media please use the hashtag - #BadriKiDulhania / While posting photos on social media please use the hashtag - #BadriKiDulhania” — font(M): Cormorant 15px/18px w400 ls normal #f6e1bb — font(D): Cormorant 14px/16.8px w400 ls normal #f6e1bb

### Mantra — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/l4GVhsnZIPJbWHE7DR9f/R76Ug8DBmfG0wgn7XIgS/fJW8kJ0eZ.js`
- editable props: Mantra: String = “ॐ श्री गणेशाय नम”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-sokg5i` — M 133,1478 124×23 · D 658,2896 124×23
    - computed(M): overflow:clip
    - **ॐ श्री गणेशाय नम** _text_ `.framer-ti5y2d` — M 133,1478 124×23 · D 658,2896 124×23
      - text: “ॐ श्री गणेशाय नम” — font(M): Gotu 15px/22.5px w400 ls normal #ac9545

### Audio — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`
- editable props: Source: Enum;  : String;  : File; Playing: Boolean; Loop: Boolean; Progress: Number; volume: Number; Progress: Color = “{'$expr': 'Audio.defaultProps.progressColor'}”; Track: Color = “{'$expr': 'Audio.defaultProps.trackColor'}”; Player: Color = “{'$expr': 'Audio.defaultProps.background'}”; Font: None; gap: Number; Play/Pause: Boolean; Track: Boolean; Time: Boolean; On Leave: Boolean; On Play: Enum; onPlay: EventHandler; onPause: EventHandler; onEnd: EventHandler; onTimeUpdate: EventHandler
- Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.

### CTA 3 — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/QurFyIH2jeyo9gQomiFv/hE1Sj9euL7rgFjE3OlHa/XR3AGVIPl.js`
- variants: Desktop + tablet (`UeIsfCmuY`), Phone (`VVJ9I4j1o`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-bkk9xd` — M -266,11303 924×924 · D 413,10042 614×614
    - **(unnamed)** _image_ `.framer-1o38f4i` — M -451,11117 1295×1295 · D 286,9915 868×868
      - computed(M): transform:matrix(0.605813, 0.795607, -0.795607, 0.605813, 0, 0)
      - asset: `assets/images/XONgEAErtGEWyGU2daiM0Tke5U.png` (2168×2168, fit fill)
      - fx: scroll-transform (trigger=onScroll, viewportThreshold=None): @start {rotate:1002} -> @start {identity}
      - fx: loop: to {rotate:365} [type=tween duration=10 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
    - **CTA 2** _image_ `.framer-1qbtx1q` — M -171,11401 734×734 · D 485,10113 471×471
      - computed(M): position:absolute; top:98px; zIndex:1
      - asset: `assets/images/Aof0oMPsYxLFv2zceiax3Nj7qyU.png` (1814×1814, fit fill)
    - **(unnamed)** _frame_ `.framer-6m5jsz` — M -113,11732 617×231 · D 566,10308 307×193
      - computed(M): position:absolute; top:545.156px; zIndex:1; transform:matrix(1, 0, 0, 1, 0, -115.695)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
      - **See the route** _text_ `.framer-2nw8zl` — M 35,11732 321×118 · D 559,10308 321×84
        - text: “Follow the action / Follow the action” — font(M): Cormorant Upright 70px/58.8px w400 ls normal #fef6d1 — font(D): Cormorant Upright 50px/42px w400 ls normal #fef6d1
      - **Click to open the map** _text_ `.framer-9zjwrc` — M 63,11860 265×23 · D 635,10402 170×41
        - text: “Click the link to open Instagram / Click the link to open Instagram” — font(M): Cormorant 19px/22.8px w400 ls normal #fef6d1 — font(D): Cormorant 17px/20.4px w400 ls normal #fef6d1
      - **ChatGPT Image Aug 20, 2025 at 01_02_57 PM 1** _image_ `.framer-1yqo92c` — M 150,11892 91×71 · D 697,10453 45×48
        - asset: `assets/images/gdmN2dDmg0szS1jwXPJFJZ0xsIE.png` (338×339, fit fill)
        - link: {'$ref': 'hah7YEktd'}

### Pendant — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/rQN9pigkb2gJMTiTcq5I/zCKLRgHUQqmikYXGCRc0/EbleDXkVB.js`
- variants: Desktop (`LVn1XTe0j`), Phone (`TTNOXUvuF`)
- uses: Slideshow
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _image_ `.framer-fvj4o3` — M -270,7755 931×931 · D 272,7265 897×897
    - asset: `assets/images/ZcRhO3OIg6FxXJGYnWlxDDJdt00.png` (1123×1123, fit fill)
    - **Slideshow** _code-component: Slideshow_ `` — M – · D –
      - props: Align=center; Arrows={"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 16, "arrowPadding": -86, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight"…; Auto Play=True; Radius=300; Direction=left; Draggable=True; Effects={"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}; Clipping={"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 1, "overflow": false}; Gap=0; Interval=2; Items=1; Padding=0; paddingBottom=0; paddingLeft=0; paddingPerSide=False; paddingRight=0; paddingTop=0; Dots={"dotsActiveOpacity": 1, "dotsBackground": "rgba(0, 0, 0, 0.2)", "dotsBlur": 0, "dotsFill": "rgb(255, 255, 255)", "dotsGap": 10, "dotsInset"…; Content=[{"$expr": "_jsx(Image,{background:{alt:\"\",fit:\"fill\",intrinsicHeight:600,intrinsicWidth:337.5,pixelHeight:1350,pixelWidth:1080,sizes:\"…; Current=0;

### Slideshow — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`
- editable props: Content: Array; Direction: Enum = “{'$expr': 'Slideshow.defaultProps.direction'}”; Auto Play: Boolean = “True”; Interval: Number = “1.5”; Draggable: Boolean = “False”; Current: Number = “{'$expr': 'Slideshow.defaultProps.startFrom'}”; Effects: Object; Align: Enum = “center”; Items: Number = “{'$expr': 'Slideshow.defaultProps.itemAmount'}”; Gap: Number; Padding: FusedNumber = “0”; Radius: Number = “0”; Transition: Transition = “{'$expr': 'Slideshow.defaultProps.transitionControl'}”; Clipping: Object; Arrows: Object; Dots: Object
- Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.

### Couple's message — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/ul9CnOUu4Qphpg1PHT9a/rxctZzwM0lV1kz1bE8rq/CWUYi2ik8.js`
- variants: Desktop + tablet (`At3_yzDr0`), Phone (`h1X6IILMa`)
- editable props: Message: String = “We are both so delighted that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-l7j1zt` — M 25,7551 340×165 · D 395,7130 650×135
    - computed(M): overflow:clip
    - **Couple's message** _text_ `.framer-xlue5t` — M 25,7556 340×154 · D 395,7159 650×77
      - text: “We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and ” — font(M): Cormorant 16px/19.2px w400 ls normal #0c4860

### withoutFramerBadge — code · `../../framer-source/src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js`
- `withoutFramerBadge` code override: injects CSS hiding the 'Made in Framer' badge. Not needed in a rebuild.

### Countdown — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`
- editable props: Date: Date = “{'$expr': 'defaultDate.toISOString()'}”; UTC: Number = “0”; Style: Object; font: Font; color: Color = “#999”; Label: Color = “rgba(153,153,153,0.5)”; onComplete: EventHandler
- Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.

### Smooth Scroll — code · `../../framer-source/src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js`
- editable props: Intensity: Number = “10”
- Framer-University 'Smooth Scroll' code component. Instantiates Lenis 1.1.9 (`new Lenis({duration: intensity/10})`, so intensity 10 -> duration 1.0s), drives it with a requestAnimationFrame loop, scrolls to top on mount, stops Lenis when any element has `data-frameruni-stop-scroll` or <html> has overflow:hidden (MutationObserver), adds `data-lenis-prevent` to every element with overflow:auto, and hijacks same-page #anchor links to `lenis.scrollTo(hash, {offset: -scrollMarginTop})`. Injects CSS: `html.lenis{height:auto}`, `.lenis.lenis-smooth{scroll-behavior:auto!important}`, `.lenis.lenis-stopped{overflow:hidden}`. Rebuild: `new Lenis({ duration: 1 })` + rAF loop (or lenis/react).

### Family names 2 — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/YTw2HfXl7b7Y5rMmTIDp/GyCgOFEhbuQp9XA8xWiD/ZtWvFM0rV.js`
- variants: Desktop + tablet (`uloxJ0t5s`), Phone (`csPF25Krs`)
- editable props: Relation: String = “Daughter of”; Parents: String = “Mrs. Reena & Mr. Kamal Mittal,”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-omr146` — M 0,2317 390×180 · D 0,4114 1440×210
    - computed(M): overflow:clip
    - **(unnamed)** _frame_ `.framer-c5qoi5` — M 0,2349 390×50 · D 0,4146 1440×70
      - **Text 1** _text_ `.framer-15b9sdl` — M 0,2349 390×20 · D 0,4146 1440×30
        - text: “Daughter of / Daughter of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #ac9545
      - **Text 2** _text_ `.framer-1wj7b8h` — M 0,2379 390×20 · D 0,4186 1440×30
        - text: “Mrs. Reena & Mr. Kamal Mittal, / Mrs. Reena & Mr. Kamal Mittal,” — font(M): Cormorant Upright 20px/20px w400 ls -1px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #ac9545
    - **Text 3** _text_ `.framer-13yttev` — M 0,2445 390×20 · D 0,4262 1440×30
      - text: “On the following events / On the following events” — font(M): Cormorant Upright 20px/20px w400 ls -1px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #ac9545

### Family message — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/zQJKH5huCwuSd6zURpGZ/VBgAy4i05bhLEkFSXXEz/ewDP9LSUQ.js`
- variants: Desktop + tablet (`IylPxKka_`), Phone (`ZgTVo_Rem`)
- editable props: Message: String = “Mittal family is excited that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-185etpf` — M 20,12433 350×34 · D 511,10905 418×34
    - computed(M): overflow:clip
    - **Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.** _text_ `.framer-8mqvhq` — M 20,12433 350×34 · D 511,10905 418×34
      - text: “Mittal family is excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #44139b

### Family names — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/6DO3ZqaXHXO9kIVVS8eP/kIUwtYCVmzJPnKB9iXVS/g8IzCUhnO.js`
- variants: Desktop + tablet (`m0xjdm2fz`), Phone (`WZ1jbCL3w`)
- editable props: Blessing of: String = “With the heavenly blessings of ”; Grandparents: String = “Smt. Sita Devi & Sm. Kamal Mittal”; Parents: String = “Mrs. Lata & Mr. Kishore Kapoor”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-pi54um` — M 0,1655 390×206 · D 0,3105 1440×256
    - computed(M): overflow:clip
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-6e6lk2` — M 89,1693 212×20 · D 561,3143 318×30
      - text: “With the heavenly blessings of  / With the heavenly blessings of ” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #ac9545
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-eywdfr` — M 63,1723 263×20 · D 523,3183 395×30
      - text: “Smt. Sita Devi & Sm. Kamal Mittal / Smt. Sita Devi & Sm. Kamal Mittal” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #ac9545 — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #ac9545
    - **and** _text_ `.framer-z0vfwb` — M 179,1753 32×30 · D 696,3223 48×45
      - text: “—— / ——” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #ac9545 — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #ac9545
    - **Mrs. Lata & Mr. Kishore Kapoor** _text_ `.framer-9qocwq` — M 83,1793 225×30 · D 551,3278 337×45
      - text: “Mrs. Lata & Mr. Kishore Kapoor / Mrs. Lata & Mr. Kishore Kapoor” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #ac9545 — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #ac9545

### Watermark — generated · `../../framer-source/src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js`
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-15br9zz` — M 24,507 343×77 · D 163,539 327×73
    - computed(M): borderTopLeftRadius:38.81px
    - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
    - **Missing Piece Logo** _image_ `.framer-1ecq5nh` — M -30,507 446×77 · D 112,539 423×73
      - computed(M): mixBlendMode:exclusion
      - asset: `assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png` (1024×1024, fit fill)

### Floating button — generated · `../../framer-source/src/LpQMHSxlP/framerusercontent.com/modules/EKd50zxPNo2T6wjYZo90/9v2Dq260MavxErwySvDN/LpQMHSxlP.js`
- variants: Variant 1 (`PeCAeFQ05`), Buy button - 1999 (`L2SppujR3`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _text-fragment_ `.framer-149jzij` — M 72,636 246×48 · D 1154,36 246×48
    - computed(M): backgroundColor:rgba(255, 255, 255, 0.73); borderTopLeftRadius:38.81px
    - text: “Buy Now  / INR 3999 / INR 1999” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - link: {'$ref': 'oYsZVBOnc', '$expr': 'undefined'}
    - **₹ 5999** _text_ `.framer-z9wsth` — M 106,647 91×26 · D 1188,47 91×26
      - text: “Buy Now ” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - **₹ 5999** _text_ `.framer-1uyt5ek` — M 229,649 74×22 · D 1311,49 74×22
      - text: “INR 3999 / INR 1999” — font(M): Manrope 18px/21.6px w600 ls -0.36px #ffffff

### Event Card 2 — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/50Eo6LCbE1tk7xV7QxIN/Y8beHzfvZc1Vfp1Pc5lu/qwfLMyoac.js`
- editable props: Image: ResponsiveImage; Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-j2h2je` — M -19,2497 429×553 · D 67,4424 429×553
    - **(unnamed)** _frame_ `.framer-f7k6uh` — M -19,2497 429×553 · D 67,4424 429×553
      - **Image and elements** _frame_ `.framer-1ili1ku` — M -19,2486 429×406 · D 67,4414 429×406
        - **The card** _frame_ `.framer-1rpake` — M -19,2486 429×406 · D 67,4414 429×406
          - **Event image** _image_ `.framer-1y6mu2p` — M 74,2498 244×369 · D 160,4425 244×369
            - computed(M): position:absolute; top:11.25px; borderTopLeftRadius:203.49px
          - **Hot air balloon + jotti** _image_ `.framer-qyzqkd` — M 56,2437 141×187 · D 142,4365 141×187
            - computed(M): position:absolute; top:-49px
            - asset: `assets/images/LQC5ElMk4rqJ4rtBP5vF6B4.png` (2842×2846, fit fit, pos center center)
          - **Hotel** _image_ `.framer-1rs6urz` — M -12,2711 196×178 · D 74,4638 196×178
            - computed(M): position:absolute; top:237px; transform:matrix(0.987688, -0.156434, 0.156434, 0.987688, 0, 0)
            - asset: `assets/images/64NTAFiZlzU2kGaVG82xflIhbqk.png` (2892×2078, fit stretch, pos center center)
          - **Moon** _image_ `.framer-g71nwn` — M 244,2586 162×222 · D 330,4514 162×222
            - computed(M): position:absolute; top:211.109px; transform:matrix(0.992546, -0.121869, 0.121869, 0.992546, 0, -103.5); filter:drop-shadow(rgba(0, 0, 0, 0.2) 0px 1.4px 1px) drop-shadow(rgba(0, 0, 0, 0.286) 0px 3.38px 3px) drop-shadow(rgba(0, 0, 0, 0.357) 0px 6.37px 5px) drop-shadow(rgba(0, 0, 0, 0.424) 0px 11.36px 8px) drop-shadow(rgba(0, 0, 0, 0.51) 0px 21.25px 15px) drop-shadow(rgba(0, 0, 0, 0.71) 0px 50.87px 34px)
            - asset: `assets/images/wHXdUM5TWv2v0SV6GoD6XjI7A8.png` (1130×1185, fit fill)
            - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateY(-50%) ${t}`'}
          - **Rectangle 41** _frame_ `.framer-1ik77g7` — M 61,2486 268×390 · D 147,4414 268×390
            - computed(M): position:absolute; top:0px; borderTopLeftRadius:127.18px
      - **Details** _frame_ `.framer-1coik32` — M -19,2902 429×158 · D 67,4830 429×158
        - **Event name** _text_ `.framer-1qi94va` — M 117,2902 155×68 · D 203,4830 155×68
          - text: “Mehendi” — font(M): Cormorant Infant 45px/67.5px w400 ls normal #ac9545
        - **Date and day** _text_ `.framer-oifpdg` — M -19,2970 429×14 · D 67,4897 429×14
          - text: “Thursday, January 25th ” — font(M): Cormorant 14px/14px w400 ls normal #ac9545
        - **Venue** _text_ `.framer-fkuhmo` — M -19,2984 429×14 · D 67,4911 429×14
          - text: “JW Mariott, Mussoorie” — font(M): Cormorant 14px/14px w400 ls normal #ac9545
        - **Time** _text_ `.framer-1bv1hg8` — M -19,2998 429×14 · D 67,4925 429×14
          - text: “6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #ac9545
        - **Location** _frame_ `.framer-2z8xos` — M -19,3012 429×48 · D 67,4939 429×48
          - **Map link** _text_ `.framer-1s5joo0` — M -19,3029 429×14 · D 67,4956 429×14
            - text: “See the route” — font(M): Cormorant 14px/14px w700 ls normal #e6d3ff

### sharedStyle — generated · `../../framer-source/src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/UiN86NjWbCSpc3kmTlUm/q1Spmxhobal2KBAZJjls/Yt_9XCLfK.js`
