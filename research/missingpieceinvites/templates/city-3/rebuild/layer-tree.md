# city-3 — Framer layer tree

Demo: https://www.missingpieceinvites.com/demos/city-3 · page source: `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/yvlGdmXuhr9Myuiy5rPG/gQ027VaWBmjjLOygNDmJ/Z3nUQBeos.js`

Breakpoints: **Phone** `(max-width: 809.98px)` (`.framer-v-geqafa`), **Tablet** `(min-width: 810px) and (max-width: 1399.98px)` (`.framer-v-1epvglb`), **Desktop** `(min-width: 1400px)` (`.framer-v-h384p3`)

Page height: mobile 15300px · desktop 15247px

Legend: `M`/`D` = measured box on mobile (390w) / desktop (1440w) as `x,y w×h` in document px; `css` = authored Framer CSS (Desktop base → `Phone:` overrides); trivial unnamed wrappers are collapsed. Full data incl. computed styles: `layer-tree.json`.

## Page
- **(unnamed)** _frame_ `.framer-h384p3` — M 0,0 390×15300 · D 0,0 1440×15247
  - css: background-color:#ffffff; display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:1400px; · Phone: background-color:#23718a; width:390px
  - computed(M): overflow:clip; backgroundColor:rgb(35, 113, 138)
  - **Music** _frame_ `.framer-1jghcb2` — M 195,620 1×1 · D 720,10 1×1
    - css: display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:10px; width:min-content; z-index:10; · Phone: top:620px
    - computed(M): position:sticky; top:620px; zIndex:10
    - **Add your music file** _code-component: Audio_ `.framer-w3o3kp-container` — M 322,639 39×39 · D 1081,48 1×30
      - css: height:29px; position:absolute; right:-362px; top:38px; width:1px; z-index:10; · Phone: height:39px; right:-165px; top:19px; width:39px
      - computed(M): position:absolute; top:19px; zIndex:10; transform:matrix(0.999885, 0, 0, 0.999885, 0, 0)
      - fx: loop: to {scale:1.1} [type=spring duration=1 bounce=0.15 delay=0] repeatType=mirror repeatDelay=0 pauseOffscreen=False
      - props: Player=rgb(255, 0, 94); borderRadius=8; bottomLeftRadius=8; bottomRightRadius=8; Font={}; gap=15; isMixedBorderRadius=False; Loop=True; padding=14; paddingBottom=14; paddingLeft=14; paddingPerSide=False; paddingRight=14; paddingTop=14; On Leave=True; Playing=True; Progress=11; Progress=rgb(255, 255, 255); Play/Pause=True; Time=False; Track=False; srcFile=https://framerusercontent.com/assets/kY6M0obZkyuh7pFgV0uVgg9FfU.mp3; Source=Upload; srcUrl=https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3; topLeftRadius=8; topRightRadius=8; Track=rgb(255, 255, 255); volume=100
      - props by breakpoint: {"Phone": {"borderRadius": 20, "bottomLeftRadius": 20, "bottomRightRadius": 20, "onPlayGlobalPauseOption": "pause", "padding": 10, "paddingBottom": 10, "paddingLeft": 10, "paddingRight": 10, "paddingTop": 10, "srcUrl": "", "topLeftRadius": 20, "topRightRadius": 20}}
  - **Main Container** _frame_ `.framer-15p3u9` — M 0,1 390×15299 · D 0,1 1440×15246
    - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%
    - **Buy button stack** _frame_ `.framer-1iohd28` — M 0,620 390×1 · D 0,1 1440×1
      - css: bottom:10px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:0px; width:100%; z-index:10; · Phone: top:620px
      - computed(M): position:sticky; top:620px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Floating button** _component: Floating button_ `.framer-k23xww-container` — M 72,636 246×48 · D 1154,28 246×48
        - css: height:48px; position:absolute; right:40px; top:27px; width:auto; z-index:10; · Phone: left:50%; right:unset; top:16px
        - computed(M): position:absolute; top:16px; zIndex:10; transform:matrix(1, 0, 0, 1, -123, 0)
        - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
        - fx on Phone: in-view: enter {opacity:0} -> visible [type=spring duration=2 bounce=0.2 delay=2]; exit {opacity:0}; once=False threshold=0 | transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - props: Link=https://rzp.io/rzp/city3; Variant=Variant 1
        - props by breakpoint: {"Phone": {"transformTemplate": {"$ref": "transformTemplate1", "$expr": "(_,t)=>`translateX(-50%) ${t}`"}}}
    - **Watermark** _frame_ `.framer-g3m3gs` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-k1qz9p-container` — M 24,502 343×77 · D 991,449 327×73
        - css: height:73px; left:calc(80.16666666666669% - 327px / 2); position:absolute; top:calc(35500% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(53000% - 77px / 2); width:343px
        - computed(M): position:absolute; top:491.5px; zIndex:3; opacity:0.37
      - **Trans** _image_ `.framer-yqlyen` — M 0,10 392×850 · D – · hidden on Desktop,Tablet
        - css: aspect-ratio:0.4612676056338028 / 1; height:var(--framer-aspect-ratio-supported, 850px); left:0px; position:absolute; right:-2px; top:0px; z-index:9
        - computed(M): position:absolute; top:0px; zIndex:9
        - asset: `assets/images/CrkrJDdeoM65OHFWoOmjt0Jln9Y.png` (393×852, fit fill)
    - **Watermark** _frame_ `.framer-1n0n3bs` — M 0,10 390×1 · D – · hidden on Desktop,Tablet
      - css: bottom:0px; display:flex; flex-direction:row; gap:10px; height:1px; padding:0px; position:sticky; top:10px; width:100%; z-index:10
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-1kwdv5a-container` — M 24,682 343×77 · D –
        - css: height:77px; left:calc(50.00000000000002% - 343px / 2); position:absolute; top:calc(71000% - 77px / 2); width:343px; z-index:3
        - computed(M): position:absolute; top:671.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-1charvo` — M 0,10 390×1 · D 0,130 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:130px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-1fknkaa-container` — M 24,335 343×77 · D 167,448 327×73
        - css: height:73px; left:calc(22.91666666666669% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(36300% - 77px / 2); width:343px
        - computed(M): position:absolute; top:324.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-1gvvbdf` — M 0,10 390×1 · D 0,100 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-q80y1r-container` — M 24,193 343×77 · D 557,418 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(35400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(22100% - 77px / 2); width:343px
        - computed(M): position:absolute; top:182.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-o4qeyj` — M 0,10 390×1 · D 0,100 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:100px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-15fk8sy-container` — M 24,193 343×77 · D 557,208 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(14400% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(22100% - 77px / 2); width:343px
        - computed(M): position:absolute; top:182.5px; zIndex:3; opacity:0.37
    - **Watermark** _frame_ `.framer-csvwsf` — M 0,10 390×1 · D 0,150 1440×1
      - css: bottom:0px; display:flex; flex-direction:row; gap:0px; height:1px; padding:0px; position:sticky; top:150px; width:100%; z-index:10; · Phone: gap:10px; top:10px
      - computed(M): position:sticky; top:10px; zIndex:10
      - fx: in-view: enter {opacity:0} -> visible [type=spring duration=3 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
      - **Watermark** _component: Watermark_ `.framer-14srv2l-container` — M 24,49 343×77 · D 557,670 327×73
        - css: height:73px; left:calc(50.00000000000002% - 327px / 2); position:absolute; top:calc(55600% - 73px / 2); width:327px; z-index:3; · Phone: height:77px; left:calc(50.00000000000002% - 343px / 2); top:calc(7700% - 77px / 2); width:343px
        - computed(M): position:absolute; top:38.5px; zIndex:3; opacity:0.37
    - **Section 1** _frame_ `.framer-d59tq5` — M 0,8 390×8274 · D 0,7 1440×8104
      - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:20px 0px 0px 0px; position:relative; width:100%
      - **Sky 1** _image_ `.framer-16k0dyo` — M 0,8 390×951 · D 0,7 1440×963
        - css: display:flex; flex-direction:column; gap:0px; height:auto; left:0px; padding:0px; position:absolute; right:0px; top:0px; z-index:0; · Phone: height:951px
        - computed(M): position:absolute; top:0px; zIndex:0
        - asset: `assets/images/gKsY2P8sUeXBBBzdDqRJVpTculc.png` (2490×1666, fit fill, pos center top)
      - **Sky 2** _image_ `.framer-vro5pp` — M 0,8 390×910 · D 0,7 1440×958
        - css: display:flex; flex-direction:column; gap:0px; height:auto; left:0px; padding:0px; position:absolute; right:0px; top:0px; z-index:1; · Phone: height:910px
        - computed(M): position:absolute; top:0px; zIndex:1
        - asset: `assets/images/qUuqco2TPJUjr5uWkN006wLOfI.png` (2543×1692, fit fill, pos center top)
        - fx: appear(on load, optimized): {opacity:0.001} -> {identity} [type=spring duration=8.5 bounce=0 delay=0]
      - **Couple's names** _component: Couple names_ `.framer-1ba1iv1-container` — M -405,8 1200×249 · D 120,7 1200×332
        - css: height:auto; left:50%; position:absolute; top:0px; width:1200px; z-index:5
        - computed(M): position:absolute; top:0px; zIndex:5; transform:matrix(1, 0, 0, 1, -600, 0)
        - fx: parallax: speed=50% offset=0 adjustPosition=False
        - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
        - props: Name 2=Kanika; Variant=Desktop + Tablet; Name 1=Abhishek; weds=weds
        - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **Structure** _image_ `.framer-i1ewiu` — M 0,28 390×1508 · D 0,27 1440×3248
        - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; z-index:7; · Phone: height:auto
        - computed(M): zIndex:7
        - asset: `assets/images/J2r4aVMfKUOZD2KYdUAFMfBRaw.png` (1469×3408, fit fill, pos center center)
        - fx: appear(on load, optimized): {scale:1.5, y:1000} -> {identity} [type=spring duration=5 bounce=0 delay=0]
        - fx on Phone: appear(on load, optimized): {scale:1.8, y:600} -> {identity} [type=spring duration=5 bounce=0 delay=0]
        - **DO NOT EDIT | CHANGES IRREVERSIBLE** _code-component: ParticlesBackground_ `.framer-dzwnee-container` — M 0,28 390×1467 · D 0,27 1440×3088
          - css: height:3088px; left:0px; position:absolute; right:0px; top:0px; z-index:10; · Phone: height:1467px
          - computed(M): position:absolute; top:0px; zIndex:10
          - fx: appear(on load, optimized): {y:-710} -> {identity} [type=spring duration=6 bounce=0 delay=0]
          - props: Background Color=rgba(0, 0, 0, 0); Density=3; Fade In (s)=1; Particle Count=60; Particle Size=4; Petal Image=assets/images/0TbeToJpZ0axXLhIwO9c4AInc8.png; Rotation (deg/s)=5; Speed=0.5
          - props by breakpoint: {"Phone": {"particleCount": 30}}
      - **(unnamed)** _image_ `.framer-1qzkcy5` — M 0,1536 390×6746 · D 0,3275 1440×4836
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 210px 0px; position:relative; width:100%; · Phone: padding:0px 0px 130px 0px
        - computed(M): overflow:clip
        - asset: `assets/images/IAX16zUfGQTloBuJOM0fcz3v7k.png` (1444×4489, fit fill, pos center top)
        - **Invite** _frame_ `.framer-1yioglu` — M 0,1536 390×1042 · D 0,3275 1440×1639
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:110px 0px 100px 0px; position:relative; width:100%; z-index:5; · Phone: gap:0px; padding:70px 0px 0px 0px; z-index:6
          - computed(M): zIndex:6; overflow:clip
          - **Mantra** _component: Mantra 3_ `.framer-10uh0cx-container` — M 133,1606 124×23 · D 658,3385 124×23
            - css: height:auto; position:relative; width:124px
            - props: Mantra=ॐ श्री गणेशाय नम 
          - **Ganesha ji** _image_ `.framer-1fxmmsy` — M 128,1629 134×134 · D 637,3418 166×166
            - css: aspect-ratio:1 / 1; height:var(--framer-aspect-ratio-supported, 166px); position:relative; width:166px; · Phone: height:var(--framer-aspect-ratio-supported, 134px); width:134px
            - asset: `assets/images/GMRjVJbfA2L4bvUzZ54Rr8.png` (397×420, fit fill)
          - **Family names** _component: Family names_ `.framer-jidt0w-container` — M 0,1763 390×206 · D 0,3594 1440×256
            - css: height:auto; position:relative; width:100%
            - props: Blessing of=With the heavenly blessings of ; Grandparents=Smt. Seema Bajaj W/o Late Sh. Rajesh Bajaj; Parents=Mrs. Vandana & Kishore Bajaj; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Middle text** _frame_ `.framer-k4gcrx` — M 0,1969 390×163 · D 0,3860 1440×116
            - css: display:flex; flex-direction:column; gap:0px; height:min-content; padding:0px; position:relative; width:100%; · Phone: height:163px
            - computed(M): overflow:clip
            - **INVITE** _text_ `.framer-bzpkva` — M 66,1992 258×116 · D 559,3860 323×116
              - css: height:116px; position:relative; width:auto
              - text: “INVITE” — font(M): Cormorant Infant 80px/96px w400 ls normal #000000 — font(D): Cormorant Infant 100px/70px w400 ls normal #000000
          - **Join us 2** _component: Join us 2_ `.framer-7zvn2i-container` — M -28,2132 446×31 · D 497,3986 446×31
            - css: height:31px; position:relative; width:446px
            - props: Variant=Desktop; Join us=You to join us in the wedding celebrations of
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Couple's names 2** _component: Couple's names 2_ `.framer-160ueqf-container` — M 0,2163 390×235 · D 0,4027 1440×568
            - css: height:auto; position:relative; width:100%
            - props: Name 2=Kanika; Name 1=Abhishek; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Family names 2** _component: Parent's names_ `.framer-18ysl8f-container` — M 0,2398 390×180 · D 0,4604 1440×210
            - css: height:auto; position:relative; width:100%
            - props: Relation=Daughter of; Parents=Mrs. Manisha & Ajay Gupta; Variant=Desktop + tablet
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
        - **Events** _frame_ `.framer-tlgi53` — M 0,2588 390×4416 · D 0,4924 1440×1717
          - css: display:flex; flex-direction:row; gap:80px 10px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:15px 10px; z-index:2
          - computed(M): zIndex:2
          - **Card 1** _component: Event Card 4_ `.framer-13wt96z-container` — M -93,2588 577×724 · D 235,4924 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Mehendi; Time=9pm Onwards; Date=Monday, 4th Feb 2026; Venue=W Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/CNV6TocAsqo6UUj7gdvty3taNis.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 2** _component: Event Card 4_ `.framer-4737k0-container` — M -93,3326 577×724 · D 725,4924 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Haldi; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/ilKKBhhoD0X40ZA48v6MUD0xHTQ.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 3** _component: Event Card 4_ `.framer-182k1io-container` — M -93,4065 577×724 · D 235,5523 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Cocktail; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=JW Mariott, Mussoorie; Variant=Event Card - Desktop; Image=assets/images/htQi0piLzHvxkwFwbPxlEETcA.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 4** _component: Event Card 4_ `.framer-eveynp-container` — M -93,4803 577×724 · D 725,5523 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Pre-wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/8Nc49Xc8QbB3fF9mx1UviUwNeQ.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 5** _component: Event Card 4_ `.framer-net85c-container` — M -93,5542 577×724 · D 235,6122 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Wedding; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/34SrI1zlhLkfkozzxLlLm8PLms.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
          - **Card 6** _component: Event Card 4_ `.framer-19d282t-container` — M -93,6280 577×724 · D 725,6122 480×519
            - css: height:519px; position:relative; width:480px; · Phone: height:auto; width:577px
            - props: Event=Reception; Time=6pm Onwards; Date=Friday, March 9th 2026; Venue=Taj Exotica Resort, Goa; Variant=Event Card - Desktop; Image=assets/images/pFKy8iRQp3lncy4CEbWSxa5yE3g.png
            - props by breakpoint: {"Phone": {"variant": "Event Card - Phone"}, "Tablet": {"variant": "Tablet"}}
        - **CTA - Location** _frame_ `.framer-5c5niq` — M 0,7014 390×1138 · D 0,6651 1440×1250
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:219px 0px 653px 0px; position:sticky; top:10px; width:100%; z-index:2; · Phone: padding:0px 0px 610px 0px; z-index:3
          - computed(M): position:sticky; top:10px; zIndex:3
          - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:770}
          - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
          - **(unnamed)** _frame_ `.framer-g225y5` — M 0,7014 390×528 · D 0,6870 1440×378
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; z-index:1; · Phone: height:528px; position:sticky; top:50px; z-index:2
            - computed(M): position:sticky; top:50px; zIndex:2
            - **CTA - Maps** _component: CTA - 4_ `.framer-mez5yf-container` — M 0,7013 390×420 · D 0,6870 1440×269
              - css: height:auto; position:relative; width:100%; · Phone: z-index:2
              - computed(M): zIndex:2
              - props: Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Button 2** _component: Button 2_ `.framer-jnlvhy-container` — M 0,7443 390×99 · D 0,7149 1440×99
              - css: height:auto; position:relative; width:100%; · Phone: z-index:2
              - computed(M): zIndex:2
              - props: Link=https://www.missingpieceinvites.com; Variant=Section 1
    - **Section 2** _image_ `.framer-49k5o9` — M 0,8282 390×2847 · D 0,8111 1440×3592
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:2; · Phone: z-index:3
      - computed(M): zIndex:3
      - asset: `assets/images/cpPypiM3PFYQnzrnBmK66Dq7ro.png` (2403×3931, fit fill)
      - **Breaker** _frame_ `.framer-whefk3` — M 0,8282 390×12 · D 0,8111 1440×26
        - css: display:flex; flex-direction:column; gap:10px; height:26px; padding:0px; position:relative; width:100%; z-index:4; · Phone: height:12px; z-index:2
        - computed(M): zIndex:2
        - **Ship** _image_ `.framer-1r8mdis` — M 427,7448 415×485 · D 904,7245 511×678
          - css: height:auto; left:50%; position:absolute; top:-792px; width:852px; z-index:2; · Phone: height:809px; left:calc(50.00000000000002% - 692px / 2); top:-696px; width:692px
          - computed(M): position:absolute; top:-696px; zIndex:2; transform:matrix(0.6, 0, 0, 0.6, 440, -300)
          - asset: `assets/images/IhUDN6Bwcj491i9A6OaNfTh4hg.png` (2711×3593, fit fill)
          - fx: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
          - fx: loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
          - fx on Phone: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity} | loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True | transformTemplate: None
          - fx on Tablet: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity} | loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True | transformTemplate: None
      - **Meet the bride and groom** _frame_ `.framer-7qwtfg` — M 0,8304 390×1649 · D 0,8147 1440×2095
        - css: display:flex; flex-direction:column; gap:97px; height:min-content; padding:300px 0px 200px 0px; position:relative; width:100%; z-index:2; · Phone: gap:163px; padding:125px 30px 200px 30px
        - computed(M): zIndex:2
        - **Content** _frame_ `.framer-1w9jqfv` — M 30,8429 330×578 · D 0,8447 1440×463
          - css: display:flex; flex-direction:column; gap:57px; height:min-content; padding:0px 300px 0px 300px; position:relative; width:100%; · Phone: gap:45px; padding:0px 30px 0px 30px
          - computed(M): overflow:clip
          - **Heading** _frame_ `.framer-swrod6` — M 60,8429 270×143 · D 300,8447 840×214
            - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%
            - computed(M): overflow:clip
            - **meet the** _text_ `.framer-1q83nje` — M 60,8429 270×25 · D 481,8447 479×36
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “meet the” — font(M): Aboreto 21px/25.2px w400 ls normal #ffffff — font(D): Aboreto 30px/36px w400 ls normal #ffffff
            - **bride and groom** _text_ `.framer-vtmkpx` — M 60,8464 270×108 · D 481,8493 479×168
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “ bride and groom” — font(M): Aboreto 45px/54px w400 ls normal #ffffff — font(D): Aboreto 70px/84px w400 ls normal #ffffff
          - **Couple's message 2** _component: Couple's message 2_ `.framer-1bzk723-container` — M 60,8617 270×390 · D 300,8718 840×192
            - css: height:192px; position:relative; width:100%; · Phone: height:auto
            - props: Message=We are both so delighted that you will be joining us to celebrate what we hope will be one of the happiest days of our lives. The love and warmth shown to us by so many people since our Mangni has been incredibly moving and has touched us deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness and prayers. We are truly looking forward to seeing you at the wedding functions.; Variant=Variant 1
        - **Mirror 2** _component: Mirror 2_ `.framer-1bftbyy-container` — M 30,9170 330×583 · D 0,9007 1440×1035
          - css: height:auto; position:relative; width:100%
          - props: Variant=Desktop
          - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **CTA - RSVP** _frame_ `.framer-pa2oz0` — M 0,9963 390×466 · D 0,10252 1440×751
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 340px 0px; position:sticky; top:10px; width:100%; z-index:1; · Phone: padding:0px 0px 55px 0px; top:50px
        - computed(M): position:sticky; top:50px; zIndex:1
        - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:600}
        - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:850}
        - **Stack** _frame_ `.framer-1f7bnyy` — M 0,9963 390×411 · D 0,10252 1440×411
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:sticky; top:10px; width:100%; z-index:1
          - computed(M): position:sticky; top:10px; zIndex:1
          - **CTA - RSVP** _component: CTA - Instagram 2_ `.framer-1mepv6o-container` — M 0,9963 390×302 · D 0,10252 1440×302
            - css: height:auto; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1
          - **Button 3** _component: Button 3_ `.framer-p98m9a-container` — M 0,10275 390×99 · D 0,10564 1440×99
            - css: height:auto; position:relative; width:100%; z-index:1
            - computed(M): zIndex:1
            - props: Link=https://wa.me/91XXXXXXXXXX; Variant=Section 2
    - **Section 3** _image_ `.framer-1xpva98` — M 0,11129 390×3363 · D 0,11703 1440×2363
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 700px 0px; position:relative; width:100%; z-index:3
      - computed(M): zIndex:3
      - asset: `assets/images/20GbrZ6LNaT0KlWFdWrLMFNdQ.png` (4630×4742, fit fill)
      - **Breaker** _frame_ `.framer-3whiij` — M 0,11129 390×76 · D 0,11703 1440×200
        - css: display:flex; flex-direction:column; gap:10px; height:100px; padding:160px 0px 40px 0px; position:relative; width:100%; z-index:4; · Phone: height:76px; padding:0px; z-index:3
        - computed(M): zIndex:3
        - **Ship** _image_ `.framer-usjukz` — M 317,10371 636×424 · D 623,10643 1074×715
          - css: aspect-ratio:1.5011600928074247 / 1; height:var(--framer-aspect-ratio-supported, 1193px); left:50%; position:absolute; top:-999px; width:1790px; z-index:2; · Phone: height:var(--framer-aspect-ratio-supported, 706px); top:-599px; width:1060px; z-index:5
          - computed(M): position:absolute; top:-599px; zIndex:5; transform:matrix(0.6, 0, 0, 0.6, -90, -300)
          - asset: `assets/images/TVSK54fqggGzN89RsJ8aYh1izU.png` (1024×1536, fit fit, pos center center)
          - fx: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
          - fx: loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - **Things to know section** _frame_ `.framer-1yndced` — M 0,11215 390×2027 · D 0,11913 1440×822
        - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:100%; z-index:2; · Phone: padding:0px 0px 100px 0px
        - computed(M): zIndex:2
        - **Combined** _frame_ `.framer-3r4zzw` — M 0,11215 390×1927 · D 0,11913 1440×822
          - css: display:flex; flex-direction:column; gap:97px; height:min-content; padding:64px 0px 0px 0px; position:relative; width:100%; z-index:2; · Phone: height:1927px; padding:160px 30px 0px 30px
          - computed(M): zIndex:2
          - **Heading** _frame_ `.framer-joc0r6` — M 30,11375 330×249 · D 0,11977 1440×273
            - css: display:flex; flex-direction:column; gap:57px; height:min-content; padding:0px 300px 0px 300px; position:relative; width:100%; · Phone: padding:0px 30px 0px 30px
            - **Things to know** _text_ `.framer-c6an1t` — M 60,11375 270×120 · D 481,11977 479×168
              - css: height:auto; position:relative; width:479px; · Phone: width:100%
              - text: “Things to know” — font(M): Aboreto 50px/60px w400 ls normal #ffffff — font(D): Aboreto 70px/84px w400 ls normal #ffffff
            - **We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.** _text_ `.framer-qhv863` — M 60,11552 270×72 · D 300,12202 840×48
              - css: height:auto; position:relative; width:100%
              - text: “To help you feel at ease and enjoy every moment of the celebrations, we’ve gathered a few thoughtful details we’d love for you to know before the big day.” — font(M): Yaldevi 15px/18px w400 ls normal #ffffff — font(D): Yaldevi 20px/24px w400 ls normal #ffffff
          - **Information** _frame_ `.framer-lnb8ba` — M 30,11721 330×1503 · D 0,12347 1440×388
            - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px 0px 200px 0px; position:relative; width:100%; · Phone: flex-direction:column; gap:204px; padding:80px 0px 200px 0px; z-index:2
            - computed(M): zIndex:2
            - **Hashtag** _component: Thing to know - Info 2_ `.framer-9aslnu-container` — M 79,11801 233×141 · D 239,12371 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=While posting photos on social media please use the hashtag - #abkan; Title=Hashtag; Icon=assets/images/4t1aa7PACXoKhBZnZQ7i0Sc2aLo.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Weather** _component: Thing to know - Info 2_ `.framer-1eoxizs-container` — M 79,12146 233×141 · D 482,12371 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=It will be mostly sunny with temperature reaching up to 28 degrees at the venue; Title=Weather; Icon=assets/images/ziIA5B1Flh5GuKzvgM5tqUhZejc.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Staff** _component: Thing to know - Info 2_ `.framer-kqouz2-container` — M 79,12491 233×141 · D 725,12371 233×141
              - css: height:141px; position:relative; width:233px
              - props: Info=We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members; Title=Staff; Icon=assets/images/iOVJURPvq6iKJsMidYeq6YUYB8Q.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
            - **Parking** _component: Thing to know - Info 2_ `.framer-130fi8o-container` — M 79,12836 233×188 · D 968,12347 233×188
              - css: height:188px; position:relative; width:233px
              - props: Info=Valet parking for all our guests will be available at the venue; Title=Parking; Icon=assets/images/E9bu9f7YkQujVXJLXvbfR8M391c.png; Variant=Desktop
              - props by breakpoint: {"Phone": {"variant": "Phone"}}
      - **CTA - Instagram** _frame_ `.framer-bifm7c` — M 0,13252 390×540 · D 0,12745 1440×621
        - css: display:flex; flex-direction:row; gap:10px; height:min-content; padding:0px 0px 210px 0px; position:sticky; top:10px; width:100%; z-index:1; · Phone: padding:0px 0px 50px 0px; top:50px
        - computed(M): position:sticky; top:50px; zIndex:1
        - fx: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:700}
        - fx on Phone: scroll-transform (trigger=onScrollTarget, viewportThreshold=0): @start {identity} -> @ref {y:1100}
        - **Stack** _frame_ `.framer-1rco7x3` — M 0,13252 390×490 · D 0,12745 1440×411
          - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px; position:relative; width:1px; z-index:1; · Phone: position:sticky; top:10px
          - computed(M): position:sticky; top:10px; zIndex:1
          - **CTA - Instagram** _component: CTA - 6_ `.framer-1xcbp25-container` — M 0,13252 390×381 · D 0,12745 1440×302
            - css: height:auto; position:relative; width:100%; z-index:1; · Phone: height:381px
            - computed(M): zIndex:1
            - props: Variant=Desktop
            - props by breakpoint: {"Phone": {"variant": "Phone"}}
          - **Button 4** _component: Button 4_ `.framer-raie29-container` — M 0,13643 390×99 · D 0,13057 1440×99
            - css: height:auto; position:relative; width:100%; z-index:1; · Phone: position:sticky; top:10px
            - computed(M): position:sticky; top:10px; zIndex:1
            - props: Link=https://missingpieceinvites.com; Variant=Section 3
    - **Footer** _image_ `.framer-f3tmrx` — M 0,14492 390×808 · D 0,14066 1440×1181
      - css: display:flex; flex-direction:column; gap:10px; height:min-content; padding:0px 0px 618px 0px; position:relative; width:100%; z-index:3; · Phone: padding:0px 0px 206px 0px; z-index:4
      - computed(M): zIndex:4
      - asset: `assets/images/z0aDoWhbHrkZy3vlCeavJxqXns.png` (1316×1501, fit fill)
      - **(unnamed)** _frame_ `.framer-yxu99l` — M 0,14492 390×10 · D 0,14066 1440×200
        - css: display:flex; flex-direction:column; gap:10px; height:58px; padding:160px 0px 40px 0px; position:relative; width:100%; z-index:4; · Phone: height:10px; padding:0px; z-index:3
        - computed(M): zIndex:3
        - **Ship** _image_ `.framer-1qkpsd0` — M 313,13728 645×430 · D 656,13074 1008×671
          - css: aspect-ratio:1.5011600928074247 / 1; gap:10px; height:var(--framer-aspect-ratio-supported, 1119px); left:50%; position:absolute; top:-916px; width:1680px; z-index:2; · Phone: height:var(--framer-aspect-ratio-supported, 716px); top:-607px; width:1075px; z-index:5
          - computed(M): position:absolute; top:-607px; zIndex:5; transform:matrix(0.6, 0, 0, 0.6, -97.5, -300)
          - asset: `assets/images/sGHqwQkhigAeUfsA2LlVMrxjE48.png` (1024×1536, fit fit, pos center center)
          - fx: scroll-transform (trigger=onInView, viewportThreshold=None): @start {scale:0.6, x:440, y:-300} -> @start {identity}
          - fx: loop: to {rotate:1} [type=tween duration=1 delay=0 ease=[0.44, 0, 0.56, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=True
          - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}
      - **Content** _frame_ `.framer-r5rpko` — M 0,14512 390×582 · D 0,14276 1440×353
        - css: display:flex; flex-direction:column; gap:67px; height:min-content; padding:19px 300px 95px 300px; position:relative; width:100%; z-index:2; · Phone: padding:149px 40px 73px 40px
        - computed(M): zIndex:2
        - **(unnamed)** _frame_ `.framer-khrulx` — M 40,14661 310×360 · D 300,14295 840×239
          - css: display:flex; flex-direction:column; gap:39px; height:min-content; padding:0px; position:relative; width:100%; z-index:1
          - computed(M): zIndex:1; mixBlendMode:multiply
          - **Heading and countdown** _frame_ `.framer-1u36527` — M 40,14661 310×181 · D 300,14295 840×77
            - css: display:flex; flex-direction:column; gap:3px; height:min-content; padding:0px; position:relative; width:100%; · Phone: gap:41px
            - **Title** _text_ `.framer-1y7jwc9` — M 40,14661 310×106 · D 300,14295 840×40
              - css: height:auto; position:relative; width:100%
              - text: “The countdown begins” — font(M): Cormorant Upright 53px/53.053px w400 ls normal #ffffff — font(D): Cormorant Upright 40px/40.04px w400 ls normal #ffffff
            - **Countdown** _code-component: Countdown_ `.framer-p2jwd8-container` — M 118,14808 155×34 · D 643,14338 155×34
              - css: height:auto; position:relative; width:auto
              - props: color=rgb(255, 255, 255); Date=2026-03-10T00:00:00.000Z; Style={"dayLabel": "D", "digitCount": false, "hourLabel": "H", "labelSpace": true, "labelType": false, "minuteLabel": "M", "numberSpace": false, "…; font={"fontFamily": "\"Cormorant Upright\", \"Cormorant Upright Placeholder\", serif", "fontSize": "34px", "fontStyle": "normal", "fontWeight": 5…; Label=rgb(255, 255, 255); UTC=0
          - **Family message 2** _component: Family message 2_ `.framer-8xub01-container` — M 40,14881 310×50 · D 511,14411 418×34
            - css: height:auto; position:relative; width:418px; · Phone: width:100%
            - props: Message=Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ; Variant=Desktop
          - **(unnamed)** _frame_ `.framer-u0215p` — M 40,14970 310×50 · D 300,14484 840×50
            - css: display:flex; flex-direction:row; gap:44px; height:min-content; padding:0px; position:relative; width:100%
            - computed(M): overflow:clip
            - **Copyright** _text_ `.framer-v7osn3` — M 117,14970 156×50 · D 642,14484 156×50
              - css: height:auto; position:relative; width:auto
              - text: “© Missing Piece 2026  / Get your wedding invite from / missingpieceinvites.com” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

## Components used (internal layer trees)

### Thing to know - Info 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/1tvZJtfLx4QCIQ3dp9L1/3Hl8JNhNXp9SZuYSj2fc/ClhOBRucY.js`
- variants: Desktop (`F2LkLbDUN`), Phone (`xgbAc6Pfi`)
- editable props: Icon: ResponsiveImage; Title: String = “Hashtag”; Info: String = “While posting photos on social media please use the hashtag ”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-17ap30v` — M 79,11801 233×141 · D 239,12371 233×141
    - **(unnamed)** _frame_ `.framer-1uo5st5` — M 95,11801 200×141 · D 256,12371 200×141
      - **ChatGPT Image Aug 20, 2025 at 02_43_47 PM 1** _image_ `.framer-1vp93cc` — M 136,11745 119×119 · D 296,12340 120×120
      - **Hashtag** _text_ `.framer-2rk1lu` — M 32,11880 327×48 · D 239,12468 234×38
        - text: “Hashtag / Hashtag” — font(M): Aboreto 40px/48px w400 ls normal #ffffff — font(D): Aboreto 32px/38.4px w400 ls normal #ffffff
      - **#BadriKiDulhania** _text_ `.framer-zdsapy` — M 95,11944 200×54 · D 256,12514 200×29
        - text: “While posting photos on social media please use the hashtag - #BadriKiDulhania / While posting photos on social media please use the hashtag - #BadriKiDulhania” — font(M): Yaldevi 15px/18px w400 ls normal #ffffff — font(D): Yaldevi 12px/14.4px w400 ls normal #ffffff

### Button 3 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/48PRepyL4Jprj6ANRnKQ/M5K40ZzirXKXElGezj3u/ftiPQbUw_.js`
- variants: Section 1 (`FAuYd9rNp`), Section 2 (`HIGh8PI9a`), Section 3 (`ppG1Wu7bi`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Section 1** _frame_ `.framer-1lvm1ex` — M 0,10275 390×99 · D 0,10564 1440×99
    - link: {'$ref': 'i9HrUZDnv', '$expr': 'undefined'}
    - **Ellipse 2** _frame_ `.framer-tg6s7x` — M 134,10263 122×122 · D 650,10543 140×140
      - computed(M): position:absolute; top:0px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(0.967868, 0.26805, -0.26805, 0.967868, 0, 0)
      - fx: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
    - **Ellipse 1** _frame_ `.framer-apt8p6` — M 162,10292 66×66 · D 687,10581 66×66
      - computed(M): position:absolute; top:17px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(1, 0, 0, 1, -33, 0)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### Mantra 3 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/4vS622qw5omtNDQ2SByX/1nU7netFgTqXqkqPmTjg/J_V2gm_ky.js`
- editable props: Mantra: String = “ॐ श्री गणेशाय नम”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-7qwmlc` — M 133,1606 124×23 · D 658,3385 124×23
    - computed(M): overflow:clip
    - **ॐ श्री गणेशाय नम** _text_ `.framer-122ph9b` — M 133,1606 124×23 · D 658,3385 124×23
      - text: “ॐ श्री गणेशाय नम” — font(M): Gotu 15px/22.5px w400 ls normal #000000

### withoutFramerUI — code · `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/6iHEGLPSuycIgSgIPJLn/jQGnuT2C7VO6OOC0dStx/Combined.js`
- `withoutFramerUI` code override (HOC): injects a <style> hiding `#__framer-badge-container` and the Framer editor bar. Not needed in a rebuild.

### Join us 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/9jZUNfRel81YslBbL7Nb/iXO0D5BllpMzDvjzpAb0/e3redO9RH.js`
- variants: Desktop (`OcgNPAuOi`), Phone (`IijW7BPhQ`)
- editable props: Join us: String = “You to join us in the wedding celebrations of”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1d9e2pd` — M -28,2132 446×31 · D 497,3986 446×31
    - computed(M): overflow:clip
    - **You to join us...** _text_ `.framer-ec6uq7` — M -27,2137 445×20 · D 498,3985 445×30
      - computed(M): position:absolute; top:14.875px; transform:matrix(1, 0, 0, 1, -222.5, -10)
      - text: “You to join us in the wedding celebrations of / You to join us in the wedding celebrations of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #000000
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translate(-50%, -50%) ${t}`'}

### CTA - 6 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/BKHQUjpaSRIlxlp07fYY/hrIhMRlq0fY9nnQvgeIy/j34G6PvoD.js`
- variants: Desktop (`XcgE2jJrv`), Phone (`DvEPdPZAI`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-ucttuf` — M 0,13252 390×381 · D 0,12745 1440×302
    - **CTA - 1** _frame_ `.framer-mc44pf` — M -118,13271 627×343 · D 407,12745 627×302
      - computed(M): overflow:clip
      - **join our journey** _text_ `.framer-1608o4t` — M -118,13281 627×243 · D 407,12795 627×162
        - text: “Follow  / the action / Follow  / the  / action” — font(M): Aboreto 70px/81.018px w400 ls normal #ffffff
      - **Click to open the map** _text_ `.framer-1seh7w3` — M -44,13560 479×24 · D 481,12993 479×24
        - text: “Click to open our Instagram page” — font(M): Yaldevi 20px/24px w400 ls normal #ffffff

### Couple's message 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/EED4UkmPHrwb71dxaC94/Pv9Yp0dR0QIlTaDiRBwc/kAiZHRdIn.js`
- variants: Variant 1 (`BhWnYGt05`), Variant 2 (`hzPITUePM`), Variant 3 (`qatcNpcCe`)
- editable props: Message: String = “We are both so delighted that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-1r57amf` — M 60,8617 270×390 · D 300,8718 840×192
    - computed(M): overflow:clip
    - **We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and has touched us both deeply. We would like to take this opportunity to thank everyone most sincerely for their kindness. We are looking forward to see you at the wedding.** _text_ `.framer-18yfxaf` — M 60,8617 270×390 · D 300,8749 840×130
      - text: “We are both so delighted that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. The affection shown to us by so many people since our roka has been incredibly moving, and ” — font(M): Yaldevi 20px/26px w400 ls normal #ffffff

### Family message 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/EkNLUrjAQiVAGL3a269O/utpcz6HhlgIGQ0o1twwf/twZVr7RBe.js`
- variants: Desktop (`TPF1S6QwD`), Tablet (`kdnSj5bZc`), Phone (`xabR43QaW`)
- editable props: Message: String = “Mittal family is excited that you are able to join us in cel”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1swbsl1` — M 40,14881 310×50 · D 511,14411 418×34
    - computed(M): overflow:clip
    - **Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives.** _text_ `.framer-13q6390` — M 40,14881 310×50 · D 511,14411 418×34
      - text: “Mittal family is excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives. ” — font(M): Cormorant Upright 14px/16.8px w400 ls normal #ffffff

### CTA - Instagram 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/F5rEbgiFbC3tRsk2IVq6/QoNWYMpPUOBFEuH35MRF/br2HAvaT7.js`
- uses: CTA - 5
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-3avbaz` — M 0,9963 390×302 · D 0,10252 1440×302
    - **CTA - 5** _component: CTA - 5_ `` — M – · D –
      - props: Variant=Desktop

### CTA - 5 — generated · `../../framer-source/src/Fx74wAGLE/framerusercontent.com/modules/bGC8reWHKacWXhSAz3H4/6wQmHiojION5gAv66KLE/Fx74wAGLE.js`
- variants: Desktop (`pG1SNaLTZ`), Phone (`dzmm2CaUo`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-lbcs4t` — M 0,9963 390×302 · D 0,10252 1440×302
    - **CTA - 1** _frame_ `.framer-1itgym3` — M 0,9963 390×302 · D 0,10252 1440×302
      - computed(M): overflow:clip
      - **join our journey** _text_ `.framer-1rq314j` — M -44,10013 479×162 · D 481,10302 479×162
        - text: “Please / rsvp” — font(M): Aboreto 70px/81.018px w400 ls normal #ffffff
      - **Click to open the map** _text_ `.framer-14i7gy5` — M -44,10211 479×24 · D 481,10500 479×24
        - text: “Click to message on WhatsApp” — font(M): Yaldevi 20px/24px w400 ls normal #ffffff

### Button 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/hueziw6JhFdN0nh6aI2E/t7K7cYgou1BonZWCAz4K/LalpB96kJ.js`
- variants: Section 1 (`OrogpzKOp`), Section 2 (`p44eDU6x_`), Section 3 (`wvu4Ugf3_`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Section 1** _frame_ `.framer-1ifv10j` — M 0,7443 390×99 · D 0,7149 1440×99
    - link: {'$ref': 'i9HrUZDnv', '$expr': 'undefined'}
    - **Ellipse 2** _frame_ `.framer-f94iam` — M 134,7431 122×122 · D 650,7128 140×140
      - computed(M): position:absolute; top:0px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(0.967868, 0.26805, -0.26805, 0.967868, 0, 0)
      - fx: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
    - **Ellipse 1** _frame_ `.framer-1uvz5sg` — M 162,7460 66×66 · D 687,7166 66×66
      - computed(M): position:absolute; top:17px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(1, 0, 0, 1, -33, 0)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### CTA - 4 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/JTZ1dhByvcur1IodC88z/EqRkzVpGv1kDSvcXTBBF/DoVf9TWIP.js`
- variants: Desktop (`XHWMpaVpj`), Phone (`BRRWC0O3H`)
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-sromq7` — M 0,7013 390×420 · D 0,6870 1440×269
    - computed(M): overflow:clip
    - **join our journey** _text_ `.framer-1u8az3q` — M 17,7213 357×116 · D 481,6887 479×162
      - text: “See the route / See the route” — font(M): Aboreto 50px/57.87px w400 ls normal #000000 — font(D): Aboreto 70px/81.018px w400 ls normal #000000
    - **Click to open the map** _text_ `.framer-19ou92p` — M -44,7365 479×24 · D 481,7085 479×24
      - text: “Click to open the map” — font(M): Yaldevi 20px/24px w400 ls normal #000000

### Parent's names — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/m1M5IJRyq1XdlZJEgv2w/70GlHrS9iHnvHEjakMdI/ne2YdLMMv.js`
- variants: Desktop + tablet (`gzU85xsWF`), Phone (`Yso0ffJ4c`)
- editable props: Relation: String = “Daughter of”; Parents: String = “Mrs. Reena & Mr. Kamal Mittal,”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-ik7oos` — M 0,2398 390×180 · D 0,4604 1440×210
    - computed(M): overflow:clip
    - **(unnamed)** _frame_ `.framer-4332cx` — M 0,2430 390×50 · D 0,4636 1440×70
      - **Daughter of...** _text_ `.framer-1i62xsz` — M 0,2430 390×20 · D 0,4636 1440×30
        - text: “Daughter of / Daughter of” — font(M): Cormorant Upright 20px/20px w400 ls -1px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #000000
      - **Names** _text_ `.framer-1vg2rhn` — M 0,2460 390×20 · D 0,4676 1440×30
        - text: “Mrs. Reena & Mr. Kamal Mittal, / Mrs. Reena & Mr. Kamal Mittal,” — font(M): Cormorant Upright 20px/20px w400 ls -1px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #000000
    - **You to join us in the wedding celebrations of** _text_ `.framer-1qqwczd` — M 0,2526 390×20 · D 0,4752 1440×30
      - text: “On the following events / On the following events” — font(M): Cormorant Upright 20px/20px w400 ls -1px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -1.5px #000000

### ParticlesBackground — code · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js`
- editable props: Particle Count: Number = “50”; Density: Number = “1”; Particle Size: Number = “1.5”; Speed: Number = “1”; Rotation (deg/s): Number = “0.2”; Fade In (s): Number = “2”; Petal Image: ResponsiveImage; Background Color: Color = “#000000”
- Custom canvas particle system (layer 'DO NOT EDIT | CHANGES IRREVERSIBLE'): N rose-petal sprites (Petal Image PNG) fall with gravity (21.6*speed*density px/s^2), a per-particle sine 'wind' drift, damping 0.995, random spin (rotationSpeed) and a fade-in over fadeDuration; fixed-timestep loop with smoothed dt, DPR-aware canvas, respawn at top. Props seen: count 60, size 4, density 3, fade-in 1s, transparent bg. Rebuild: copy the canvas loop (≈150 lines) or use tsParticles with an image shape.

### Audio — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js`
- editable props: Source: Enum;  : String;  : File; Playing: Boolean; Loop: Boolean; Progress: Number; volume: Number; Progress: Color = “{'$expr': 'Audio.defaultProps.progressColor'}”; Track: Color = “{'$expr': 'Audio.defaultProps.trackColor'}”; Player: Color = “{'$expr': 'Audio.defaultProps.background'}”; Font: None; gap: Number; Play/Pause: Boolean; Track: Boolean; Time: Boolean; On Leave: Boolean; On Play: Enum; onPlay: EventHandler; onPause: EventHandler; onEnd: EventHandler; onTimeUpdate: EventHandler
- Framer's stock Audio player (default-utils). Renders a <div> (background colour, padding, radius) containing `<audio class='framer-audio' preload='metadata' loop>` and a 16px play/pause SVG icon (no track/time in these templates: showTrack=false, showTime=false). Starts paused (`playing:false`; autoplay is blocked anyway); clicking the icon toggles `audio.play()`/`pause()`; `pauseOnExit:true` pauses it when the player scrolls out of view (the player sits in a sticky 'Music' frame so it stays in view); `onPlayGlobalPauseOption` 'continue'. Rebuild: a fixed round button toggling a looping <audio>.

### Family names — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/OK6Lsj6mhXvuLcpgZprt/kCgjk03lS508a5cpBNME/UdyaGDSE3.js`
- variants: Desktop + tablet (`s0r7GgWbH`), Phone (`z8myQHmeS`)
- editable props: Blessing of: String = “With the heavenly blessings of ”; Grandparents: String = “Smt. Sita Devi & Sm. Kamal Mittal”; Parents: String = “Mrs. Lata & Mr. Kishore Kapoor”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-1qajfaw` — M 0,1763 390×206 · D 0,3594 1440×256
    - computed(M): overflow:clip
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-qgrl8m` — M 89,1801 212×20 · D 561,3632 318×30
      - text: “With the heavenly blessings of  / With the heavenly blessings of ” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #000000
    - **With the heavenly blessings of Smt. Sita Devi & Sm. Om Puri** _text_ `.framer-1dqeal8` — M 39,1831 312×20 · D 486,3672 468×30
      - text: “Smt. Sita Devi & Sm. Kamal Mittal / Smt. Sita Devi & Sm. Kamal Mittal” — font(M): Cormorant Upright 20px/20px w400 ls -0.6px #000000 — font(D): Cormorant Upright 30px/30px w400 ls -0.9px #000000
    - **and** _text_ `.framer-1fyg7y0` — M 179,1861 32×30 · D 696,3712 48×45
      - text: “—— / ——” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #000000 — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #000000
    - **Mrs. Lata & Mr. Kishore Kapoor** _text_ `.framer-e7ewgx` — M 87,1901 216×30 · D 558,3767 324×45
      - text: “Mrs. Lata & Mr. Kishore Kapoor / Mrs. Lata & Mr. Kishore Kapoor” — font(M): Cormorant Upright 20px/30px w400 ls -0.6px #000000 — font(D): Cormorant Upright 30px/45px w400 ls -0.9px #000000

### Couple's names 2 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/reMhLpbxNWMowoNSYLlA/F3VMhlkFEpAGkuD6kF2Q/kDFG8xPG9.js`
- variants: Desktop + tablet (`f08mzsuBn`), Phone (`dYvCDlWiN`)
- editable props: Name 1: String = “Abhishek”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + tablet** _frame_ `.framer-17qs2zn` — M 0,2163 390×235 · D 0,4027 1440×568
    - **Aaditya** _text_ `.framer-1xe8d12` — M 73,2163 243×95 · D 459,4027 521×210
      - text: “Abhishek / Abhishek” — font(M): Cormorant Upright 70px/133.07px w400 ls normal #000000 — font(D): Cormorant Upright 150px/285.15px w400 ls normal #000000
    - **&** _text_ `.framer-1568jj5` — M 169,2258 53×77 · D 661,4237 117×172
      - text: “& / &” — font(M): Cormorant Upright 70px/77px w400 ls normal #000000 — font(D): Cormorant Upright 156px/171.6px w400 ls normal #000000
    - **Veera** _text_ `.framer-emq1qf` — M 98,2335 193×63 · D 513,4408 414×186
      - text: “Kanika / Kanika” — font(M): Cormorant 70px/42.07px w400 ls normal #000000 — font(D): Cormorant 150px/90.15px w400 ls normal #000000

### Button 4 — generated · `../../framer-source/src/gqfz2vchd/framerusercontent.com/modules/uAQSYTDU3L75u2VVDFdJ/pxLe8uTZ6eZza2zAi7xW/gqfz2vchd.js`
- variants: Section 1 (`bvIkJkVNp`), Section 2 (`xScNo_J6O`), Section 3 (`DAQDtjMnl`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Section 1** _frame_ `.framer-143j185` — M 0,13643 390×99 · D 0,13057 1440×99
    - link: {'$ref': 'i9HrUZDnv', '$expr': 'undefined'}
    - **Ellipse 2** _frame_ `.framer-1pqcfj1` — M 134,13631 122×122 · D 650,13037 140×140
      - computed(M): position:absolute; top:0px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(0.967868, 0.26805, -0.26805, 0.967868, 0, 0)
      - fx: loop: to {rotate:360, scale:1.1} [type=tween duration=1 delay=0 ease=[0, 0, 1, 1]] repeatType=mirror repeatDelay=0 pauseOffscreen=False
    - **Ellipse 1** _frame_ `.framer-16365tl` — M 162,13660 66×66 · D 687,13074 66×66
      - computed(M): position:absolute; top:17px; zIndex:1; borderTopLeftRadius:100%; transform:matrix(1, 0, 0, 1, -33, 0)
      - fx: transformTemplate: {'$ref': 'transformTemplate1', '$expr': '(_,t)=>`translateX(-50%) ${t}`'}

### Couple names — generated · `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/vSqktDH7C4E4ziYr6XzQ/kHCqfT6cL7ELbVo5xHWO/Y5Bz9B2FY.js`
- variants: Desktop + Tablet (`QLl3RmOS1`), Phone (`W23n6W6Ao`)
- editable props: Name 1: String = “Abhishek”; weds: String = “weds”; Name 2: String = “Kanika”
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop + Tablet** _frame_ `.framer-rvvp1f` — M -405,8 1200×249 · D 120,7 1200×332
    - **(unnamed)** _frame_ `.framer-18gievs` — M 93,92 205×66 · D 553,69 335×108
      - fx: appear(on load, optimized): {rotate:12, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “Abhishek”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “Abhishek”
    - **(unnamed)** _frame_ `.framer-11zh7yv` — M 142,158 106×33 · D 634,177 173×54
      - fx: appear(on load, optimized): {rotate:15, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “and”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “and”
    - **(unnamed)** _frame_ `.framer-1peofkq` — M 116,191 158×66 · D 591,231 258×108
      - fx: appear(on load, optimized): {rotate:-10, y:600} -> {identity} [type=spring duration=5.2 bounce=0 delay=0]
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “Kanika”
      - **(unnamed)** _text-fragment_ `` — M – · D –
        - text: “Kanika”

### Mirror 2 — generated · `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/WuvYGU6kMS40DAhQxQ6K/jWSDFK51SHxRl1amPe0i/xzrcXWIRo.js`
- variants: Desktop (`XogZcgkKF`), Phone (`cJ3Hxu0EL`)
- uses: Slideshow
- **(unnamed)** _frame_ `` — M – · D –
  - **Desktop** _frame_ `.framer-1v1xo58` — M 30,9170 330×583 · D 0,9007 1440×1035
    - **(unnamed)** _frame_ `.framer-1fvxhnu` — M 30,9058 330×807 · D 0,9007 1440×1035
      - **The frame** _image_ `.framer-umirp` — M -74,9058 539×807 · D 375,9007 691×1035
        - computed(M): zIndex:1
        - asset: `assets/images/fjBCUxg8Qw1hIeGsRaw4sjwus.png` (2064×3095, fit fill)
      - **Slideshow** _code-component: Slideshow_ `` — M – · D –
        - props: Align=center; Arrows={"arrowFill": "rgba(0, 0, 0, 0.2)", "arrowGap": 10, "arrowPadding": 20, "arrowPaddingBottom": 0, "arrowPaddingLeft": 0, "arrowPaddingRight":…; Auto Play=True; Radius=39; Direction=left; Draggable=False; Effects={"effectsHover": true, "effectsOpacity": 1, "effectsPerspective": 1200, "effectsRotate": 0, "effectsScale": 1, "playOffscreen": false}; Clipping={"fadeAlpha": 0, "fadeContent": false, "fadeInset": 0, "fadeWidth": 25, "overflow": false}; Gap=0; Interval=2; Items=1; Padding=0; paddingBottom=0; paddingLeft=0; paddingPerSide=False; paddingRight=0; paddingTop=0; Dots={"dotsActiveOpacity": 1, "dotsBackground": "rgba(0, 0, 0, 0.2)", "dotsBlur": 0, "dotsFill": "rgb(255, 255, 255)", "dotsGap": 7, "dotsInset":…; Content=[{"$expr": "_jsx(Image1,{background:{alt:\"\",fit:\"fill\",intrinsicHeight:810,intrinsicWidth:540,pixelHeight:1349,pixelWidth:1080,sizes:\"2…; Current=0

### Slideshow — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js`
- editable props: Content: Array; Direction: Enum = “{'$expr': 'Slideshow.defaultProps.direction'}”; Auto Play: Boolean = “True”; Interval: Number = “1.5”; Draggable: Boolean = “False”; Current: Number = “{'$expr': 'Slideshow.defaultProps.startFrom'}”; Effects: Object; Align: Enum = “center”; Items: Number = “{'$expr': 'Slideshow.defaultProps.itemAmount'}”; Gap: Number; Padding: FusedNumber = “0”; Radius: Number = “0”; Transition: Transition = “{'$expr': 'Slideshow.defaultProps.transitionControl'}”; Clipping: Object; Arrows: Object; Dots: Object
- Framer's stock Slideshow (v2) code component: infinite looping carousel of slot children with autoplay every `intervalControl` seconds, spring transition (`transitionControl`), optional drag, arrows (arrowOptions), progress dots (progressOptions), fade/clipping (fadeOptions), 3D effects (effectsOptions: scale/rotate/opacity/perspective for non-active slides), pauses when off-screen unless playOffscreen. Rebuild: Embla/Swiper/Keen with loop+autoplay, or a small custom Motion carousel.

### Countdown — code · `../../framer-source/src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js`
- editable props: Date: Date = “{'$expr': 'defaultDate.toISOString()'}”; UTC: Number = “0”; Style: Object; font: Font; color: Color = “#999”; Label: Color = “rgba(153,153,153,0.5)”; onComplete: EventHandler
- Benjamin den Boer's Countdown. `difference = new Date(date).setUTCHours(pickTime) - now`; re-renders every second (setTimeout aligned to the next whole second); renders `<p>` with days/hours/minutes(/seconds) and either ':' separators (labelType=true) or custom labels D/H/M/S (labelType=false) coloured with labelColor; tabular-nums; when the date has passed it renders the literal string `00:00:00:00`. Hidden (visibility) until first client render.

### Event Card 4 — generated · `../../framer-source/src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/msn45T8vUDr2dLBY5IQ2/UWKGMJg6HqNaNrfbiaR0/bhMr0UrCJ.js`
- variants: Event Card - Desktop (`B_7wIX5bF`), Event Card - Phone (`edfRB2VjL`), Tablet (`b9ECjMh1k`)
- editable props: Event: String = “Mehendi”; Date: String = “Thursday, January 25th ”; Image: ResponsiveImage; Venue: String = “JW Mariott, Mussoorie”; Time: String = “6pm Onwards”; Location: Link
- uses: sharedStyle
- **(unnamed)** _frame_ `` — M – · D –
  - **Event Card - Desktop ** _frame_ `.framer-1meg3s5` — M -93,2588 577×724 · D 235,4924 480×519
    - **All elements** _frame_ `.framer-1gezfzj` — M -98,2588 586×684 · D 235,4890 480×548
      - **(unnamed)** _frame_ `.framer-1vvddwn` — M -45,2588 480×529 · D 235,4890 480×408
        - **Cane border** _image_ `.framer-1u7bdm` — M -63,2588 516×529 · D 276,4890 398×408
          - computed(M): zIndex:7
          - asset: `assets/images/0m9uq0TOFWNKGwuXQZCrTAR0rLI.png` (696×809, fit fill)
        - **Inside** _image_ `.framer-wqotij` — M 59,2694 264×366 · D 364,4974 214×282
          - computed(M): position:absolute; top:106px; zIndex:1; borderTopLeftRadius:1000px
      - **(unnamed)** _frame_ `.framer-124yqsx` — M -98,3117 586×155 · D 235,5298 480×140
        - **Event name** _text_ `.framer-162pv9g` — M 100,3117 190×83 · D 397,5298 155×68
          - text: “Mehendi / Mehendi / Mehendi” — font(M): Cormorant Infant 55px/82.5px w400 ls normal #000000 — font(D): Cormorant Infant 45px/67.5px w400 ls normal #000000
        - **Date and day** _text_ `.framer-1wld101` — M -98,3203 586×14 · D 235,5369 480×14
          - text: “Thursday, January 25th ” — font(M): Cormorant 14px/14px w400 ls normal #000000
        - **Venue** _text_ `.framer-1qy4sn8` — M -98,3221 586×14 · D 235,5387 480×14
          - text: “JW Mariott, Mussoorie” — font(M): Cormorant 14px/14px w400 ls normal #000000
        - **Time** _text_ `.framer-kb5dpd` — M -98,3239 586×14 · D 235,5405 480×14
          - text: “6pm Onwards” — font(M): Cormorant 14px/14px w400 ls normal #000000
        - **Location** _frame_ `.framer-1cr4dc2` — M -98,3257 586×14 · D 235,5423 480×14
          - **Map link** _text_ `.framer-1a6fuij` — M -98,3257 586×14 · D 235,5423 480×14
            - text: “See the route” — font(M): Cormorant 14px/14px w700 ls normal #e6d3ff

### sharedStyle — generated · `../../framer-source/src/rwZOO6yQ4/framerusercontent.com/modules/AKQSauPkl7syVkxXdasT/riOajvzODwuJcM9WKn1c/rwZOO6yQ4.js`

### Watermark — generated · `../../framer-source/src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js`
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _frame_ `.framer-15br9zz` — M 24,502 343×77 · D 991,449 327×73
    - computed(M): borderTopLeftRadius:38.81px
    - fx: in-view: enter {opacity:0} -> visible [type=spring duration=1 bounce=0.2 delay=0]; exit {opacity:0}; once=False threshold=0
    - **Missing Piece Logo** _image_ `.framer-1ecq5nh` — M -30,502 446×77 · D 940,449 423×73
      - computed(M): mixBlendMode:exclusion
      - asset: `assets/images/3vpFOuN5tHb2JuYqzoPGPaRcA.png` (1024×1024, fit fill)

### Floating button — generated · `../../framer-source/src/LpQMHSxlP/framerusercontent.com/modules/EKd50zxPNo2T6wjYZo90/9v2Dq260MavxErwySvDN/LpQMHSxlP.js`
- variants: Variant 1 (`PeCAeFQ05`), Buy button - 1999 (`L2SppujR3`)
- editable props: Link: Link
- **(unnamed)** _frame_ `` — M – · D –
  - **Variant 1** _text-fragment_ `.framer-149jzij` — M 72,636 246×48 · D 1154,28 246×48
    - computed(M): backgroundColor:rgba(255, 255, 255, 0.73); borderTopLeftRadius:38.81px
    - text: “Buy Now  / INR 3999 / INR 1999” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - link: {'$ref': 'oYsZVBOnc', '$expr': 'undefined'}
    - **₹ 5999** _text_ `.framer-z9wsth` — M 106,647 91×26 · D 1188,39 91×26
      - text: “Buy Now ” — font(M): Manrope 22px/26.4px w600 ls -0.44px #000000
    - **₹ 5999** _text_ `.framer-1uyt5ek` — M 229,649 74×22 · D 1311,41 74×22
      - text: “INR 3999 / INR 1999” — font(M): Manrope 18px/21.6px w600 ls -0.36px #ffffff
