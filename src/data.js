// Catalogue data. Edit products, industries and services here.
  var CATS = [
    {"s":"folding-cartons","n":"Folding Cartons","d":"Printed paperboard cartons for retail, food and cosmetics — 51 styles from tuck end boxes to trays and sleeves, made to your size, stock and print.","sh":"sleeve","tp":0,"pals":[0,2,3,4,5,6],"h":"Custom printed folding cartons, made by Boxenza","ct":"Custom Printed Folding Cartons Wholesale","i":"As a folding carton packaging manufacturer, Boxenza makes custom printed folding cartons for retail, food and cosmetics brands, in wholesale quantities from 250 pieces. Pick a style below; every box is made to your size, stock and print.","tabs":[["pop","Most popular"],["tuck","Tuck end & auto bottom"],["tray","Trays & sleeves"],["display","Display boxes"],["food","Food & take-out"],["shape","Special shapes"]],"specs":[["Stock","SBS or recycled paperboard, 300–400 gsm"],["Print","Digital or offset, full colour or Pantone"],["Finish","Foil, emboss, spot UV, soft-touch"],["Ships","Flat-packed"]],"st":[["FC01","Tuck End Sleeve","sleeve",["pop","tray"],"A printed sleeve that slides over a tray or the product itself."],["FC02","6 Corner Box","tray",["pop","tray"],"A glued tray with six corners for extra strength."],["FC03","Tab Lock Tuck Top","mail",["pop","tuck"],"A tuck lid with locking tabs that keep it closed."],["FC04","Double Wall Tray & Sleeve","drawer",["pop","tray"],"A sturdy double-wall tray that slides out of a printed sleeve.",null,"Custom Double Wall Tray & Sleeve Boxes"],["FC05","Reverse Tuck End","tuck",["pop","tuck"],"End flaps tuck in opposite directions, so the front panel stays clean."],["FC06","Tuck End Snap Lock Bottom","auto",["pop","tuck"],"A snap lock base that holds heavier products securely.",null,"Custom Tuck End Snap Lock Bottom Boxes"],["FC07","Pillow","pillow",["pop","shape"],"A curved, one-piece box for small and light items."],["FC08","4 Corner Display Box","traydisp",["pop","display"],"A tray with a printed header panel for counter display."],["FC09","4 Corner Box","tray",["pop","tray"],"A simple tray glued at four corners."],["FC10","Double Wall Tray & Lid","lid",["pop","tray"],"A double-wall base with a separate fitted lid."],["FC11","Straight Tuck End","tuck",["pop","tuck"],"The classic carton, with both end flaps tucking the same way."],["FC12","Tuck End Auto Bottom","auto",["pop","tuck"],"Tuck top auto bottom boxes with a pre glued base that pops open for fast packing. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.","Tuck top auto bottom boxes","Custom Tuck Top Auto Bottom Boxes",["Tuck Top Auto Bottom","/corrugated-boxes/tuck-top-auto-bottom/"]],["FC13","T Boxes","tuck",["shape"],"A T-shaped carton that stands out on the shelf."],["FC14","Header Card","flat",["display"],"A printed card that folds over a bag so it can hang on a peg."],["FC15","Side Lock Tuck Top Display Box","traydisp",["display"],"A display box with side locks and a tuck lid.",null,"Side Lock Tuck Top Display Boxes, Custom"],["FC16","Prism Shaped Box","tuck",["shape"],"A triangular box that catches the eye on any shelf."],["FC17","5 Panel Hanger Tuck End","tuck",["display","tuck"],"A tuck end box with a hanging panel for peg hooks."],["FC18","Bookend","mail",["shape"],"A box that opens from the side like a book."],["FC19","Full Overlap Seal End Box","auto",["tuck"],"A full overlap box with glued ends and fully overlapping flaps for heavy products. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.",null,"Custom Full Overlap Seal End Boxes"],["FC20","Gable Bag","bag",["food","shape"],"A paperboard carrier with a built-in handle."],["FC21","Paper Mailer","mail",["tuck"],"A paperboard mailer for light products sent by post."],["FC22","Hexagon Box","tuck",["shape"],"A six-sided box for gifts, candles and sweets."],["FC23","Auto Bottom Display Box","traydisp",["display"],"A display box with a pre-glued base that sets up in seconds."],["FC24","Flip Out Open Dispenser","disp",["display"],"A carton whose front flips open to dispense products."],["FC25","Box with Hanging & Locking Tabs","tuck",["display"],"A box with a hang tab and locking tabs for retail racks.",null,"Custom Boxes with Hanging & Locking Tabs"],["FC26","Seal End Box","auto",["tuck"],"Ends glued shut for machine packing and tamper evidence."],["FC27","Gable Box","bag",["food","shape"],"A carry box with a handle on top, popular for food and gifts."],["FC28","Full Flap Auto Bottom","auto",["tuck"],"An auto bottom box with full-length flaps for added strength."],["FC29","Lock Cap Auto Bottom","auto",["tuck"],"An auto bottom box with a locking cap lid."],["FC30","Roll End Tuck Top with Dust Flaps","mail",["tuck"],"A roll-over lid with dust flaps that keep dirt out.",null,"Roll End Tuck Top Boxes with Dust Flaps"],["FC31","Lock Cap with Double Side Wall","tray",["tray"],"Double side walls and a lock cap for a firm, strong box.",null,"Lock Cap Boxes with Double Side Wall"],["FC32","Side Lock Cake Box","tray",["food"],"A cake box that locks at the sides without glue."],["FC33","Roll End Tray","tray",["tray"],"A tray with rolled ends for a smooth, finished edge."],["FC34","Simplex Tray","tray",["tray"],"A simple tray that folds together without glue."],["FC35","Four Corner Tray","tray",["tray"],"An open tray glued at four corners."],["FC36","Front Cut Out Display Tray","traydisp",["display","tray"],"A tray with a front cut-out that shows the product.",null,"Custom Front Cut Out Display Trays"],["FC37","Pinch Lock Tray","tray",["tray"],"A tray that locks at the corners when the walls are pinched."],["FC38","Double Glued Side Wall Tray","tray",["tray"],"Side walls glued double for extra strength.",null,"Custom Double Glued Side Wall Trays"],["FC39","Double Wall Frame Tray","tray",["tray"],"A framed tray with double walls for a premium edge."],["FC40","Stripper Lock Tray","tray",["tray"],"A tray with locking tabs that assembles without glue."],["FC41","Takeout Paperboard Box","tray",["food"],"A folding box for hot or cold food to go."],["FC42","No Glue Cake Boxes","tray",["food"],"A cake box that folds together without any glue."],["FC43","Sandwich Wedge Box","tuck",["food","shape"],"A triangular box sized for sandwiches."],["FC44","Tulip Boxes","tray",["food","shape"],"A petal-top box for cupcakes and small treats."],["FC45","Sleeve","sleeve",["tray"],"A plain printed sleeve that wraps around a box or tray."],["FC46","Fries Cup","cupsleeve",["food"],"A paperboard cup for fries and snacks."],["FC47","Take Out Boxes","tray",["food"],"Classic folded take-out containers."],["FC48","Burger Boxes","lid",["food"],"A clamshell box sized for burgers."],["FC49","Cube Shaped Carrier","bag",["shape"],"A cube-shaped box with a carry handle."],["FC50","Double Wall Frame Tray & Sleeve","drawer",["tray"],"A framed double-wall tray inside a printed sleeve.",null,"Double Wall Frame Tray & Sleeve Boxes"],["FC51","Double Wall Frame Tray & Lid","lid",["tray"],"A framed double-wall tray with a matching lid.",null,"Custom Double Wall Frame Tray & Lid Boxes"]]},
    {"s":"corrugated-boxes","n":"Corrugated Boxes","d":"Strong fluted-board mailer and shipping boxes that survive the courier — printed inside and outside, in single or double wall.","sh":"mail","tp":1,"pals":[1,1,0,1,3],"h":"Corrugated box styles","ct":"Custom Printed Corrugated Mailer Boxes","i":"Mailer and shipping boxes that survive the courier, printed inside, outside or both.","tabs":[["pop","Most popular"],["mailer","Mailer boxes"],["ship","Shipping boxes"],["special","Special"]],"specs":[["Board","E-flute for retail-ready, B or C-flute for shipping"],["Walls","Single or double wall"],["Print","Digital or offset, inside and outside"],["Ships","Flat-packed"]],"st":[["CB01","Roll End Tuck Front Corrugated Box","mail",["pop","mailer"],"The everyday mailer, with a roll end and a tuck front.",null,"Roll End Tuck Front Corrugated Boxes"],["CB02","One Piece Corrugated Mailer Box","mail",["pop","mailer"],"A one-piece mailer that folds into a strong box.",null,"Custom One Piece Corrugated Mailer Boxes"],["CB03","Corrugated Slotted Container","rsc",["pop","ship"],"The standard shipping box, with flaps that meet in the middle.",null,"Custom Corrugated Slotted Container Boxes"],["CB04","Pizza Box","tray",["pop","special"],"A flat, wide box for pizza and other flat products."],["CB05","Corrugated Box with Insert","insert",["pop","special"],"A shipping box with a fitted insert that holds the product.",null,"Custom Corrugated Boxes with Inserts"],["CB06","Tuck Top Auto Bottom","auto",["pop","ship"],"Tuck top auto bottom boxes with a tuck lid and a pre glued auto bottom that sets up fast for shipping. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.",null,null,["Tuck End Auto Bottom","/folding-cartons/tuck-end-auto-bottom/"]],["CB07","Tuck Top 1-2-3 Bottom","mail",["ship"],"A tuck top with a 1-2-3 lock bottom that needs no tape."],["CB08","Corrugated Reverse Tuck End","tuck",["mailer"],"A reverse tuck end box made in sturdy corrugated board.",null,"Custom Corrugated Reverse Tuck End Boxes"],["CB09","1-2-3 Bottom Slotted Container","rsc",["ship"],"A slotted shipper with a quick-lock bottom.",null,"Custom 1-2-3 Bottom Slotted Container Boxes"],["CB10","Corrugated Book Wrap Mailers","flatp",["mailer"],"A wrap-around mailer for books and flat items.",null,"Custom Corrugated Book Wrap Mailers"],["CB11","Tab Lock Roll End Corrugated Box","mail",["mailer"],"A roll end mailer with tab locks.",null,"Tab Lock Roll End Corrugated Boxes"],["CB12","Self Locking Corrugated Folder Box","flatp",["mailer"],"A folder-style box that locks without tape.",null,"Self Locking Corrugated Folder Boxes"],["CB13","Roll Ends with Lid","lid",["mailer"],"A roll end box with a separate lid."],["CB14","Corrugated Gusset Folder","flatp",["special"],"A folder with gussets that expands to fit thicker items."],["CB15","Auto Bottom Slotted Container","rsc",["ship"],"A slotted shipper with a pre-glued base.",null,"Custom Auto Bottom Slotted Container Boxes"],["CB16","Full Slotted Container","rsc",["ship"],"Outer flaps overlap fully for extra strength."],["CB17","Roll End Tuck Top Corrugated Box","mail",["mailer"],"A roll end box with a tuck top lid.",null,"Roll End Tuck Top Corrugated Boxes"],["CB18","Corrugated Wine Carrier","wine",["special"],"A carrier that holds wine bottles upright and apart."],["CB19","Roll End 3 Flap Lock Corrugated Box","mail",["mailer"],"A roll end box that locks with three flaps.",null,"Roll End 3 Flap Lock Corrugated Boxes"]]},
    {"s":"rigid-boxes","n":"Rigid Boxes","d":"Heavy wrapped greyboard boxes for gifts and premium products — magnetic lids, book styles and collapsible boxes with foil and ribbon finishes.","sh":"lid","tp":5,"pals":[5,2,4,0],"h":"Rigid box styles","ct":"Custom Printed Rigid Gift Boxes Wholesale","i":"Premium boxes with a heavy, high-end feel for gifts, cosmetics, electronics and keepsakes.","tabs":[["pop","Most popular"],["magnetic","Magnetic"],["lid","Lid styles"],["other","Book, slide & shapes"]],"specs":[["Board","1.5–3 mm greyboard"],["Wrap","Printed or textured paper"],["Finish","Foil, emboss, ribbon, magnets"],["Ships","Assembled or collapsible"]],"st":[["RB01","Magnetic Closure Boxes","mail",["pop","magnetic"],"A hinged lid that closes with hidden magnets."],["RB02","Lift-Off / Detachable Lid","lid",["pop","lid"],"A separate lid that lifts off the base.",null,"Custom Lift-Off Lid Rigid Boxes"],["RB03","Collapsible / Foldable","gift",["pop","other"],"Ships flat and folds up into a rigid box."],["RB04","Book Style Rigid Box","mail",["pop","other"],"Opens like a book on a spine hinge."],["RB05","Match / Slide Style","drawer",["pop","other"],"A tray that slides out of a rigid sleeve."],["RB06","Flip Top Magnetic Lock","mail",["magnetic"],"A flip-top lid held shut by a magnet."],["RB07","Partial Cover","lid",["lid"],"A lid that covers part of the base for a two-tone look."],["RB08","Shoulder / Neck","lid",["lid"],"A lid that rests on a raised inner neck."],["RB09","Hinged / Flip Lid","mail",["lid"],"A lid joined to the base along one edge."],["RB10","Round Shaped","tin",["other"],"A cylinder-shaped rigid box with a lid."],["RB11","Custom Shape","gift",["other"],"A rigid box made in the shape you need."]]},
    {"s":"box-inserts","n":"Box Inserts","d":"Die-cut inserts that hold each item in place inside the box — foam, cardboard, plastic trays and moulded pulp, cut to your product.","sh":"insert","tp":1,"pals":[1,5,0,6],"h":"Box insert styles","ct":"Custom Printed Box Inserts Wholesale","i":"Die-cut inserts that hold each item in place and make opening the box feel deliberate. Custom shipping inserts for retail, food and drinks brands, made to your size and printed with your design. Free 3D mockup and quote in 24 hours.","tabs":[["pop","Most popular"]],"specs":[["Materials","Corrugated, paperboard, foam, moulded pulp"],["Cut","Die-cut to your product"],["Fit","Made to your box size"],["Ships","Flat or nested"]],"st":[["BI01","Foam Inserts","insert",["pop"],"Precision-cut foam that cushions fragile products."],["BI02","Cardboard Inserts","insert",["pop"],"Custom cardboard inserts that hold each item in place inside the box. Die cut paperboard or corrugated inserts, made to your size, printed with your design. Free 3D mockup and quote in 24 hours.",null,"Custom Die Cut Cardboard Inserts for Boxes"],["BI03","Plastic Tray Inserts","insert",["pop"],"Formed plastic trays shaped around the product."],["BI04","Molded Pulp Inserts","insert",["pop"],"Moulded paper pulp that protects without plastic."]]},
    {"s":"paper-bags","n":"Paper Shopping Bags","d":"Branded paper carrier bags in kraft, white or full colour — Euro totes, gift bags and SOS bags with twisted-paper, rope or ribbon handles.","sh":"bag","tp":3,"pals":[1,0,3,5,4,6,2],"h":"Paper shopping bag styles","ct":"Custom Printed Paper Shopping Bags","i":"Carrier bags in kraft, white or fully printed paper, with twisted-paper, rope or ribbon handles.","tabs":[["pop","Most popular"],["lux","Luxury"],["kraft","Kraft & everyday"],["other","Bottle bags & tags"]],"specs":[["Paper","Kraft or coated art paper, 120–210 gsm"],["Handles","Twisted paper, rope or ribbon"],["Print","Digital or offset, full colour"],["Finish","Foil, emboss, soft-touch"]],"st":[["PB01","Euro Tote Bags","bag",["pop","lux"],"A rigid, glossy bag with a reinforced top."],["PB02","Kraft Paper Bags","bag",["pop","kraft"],"Everyday carrier bags in natural or white kraft."],["PB03","Die Cut Bags","sos",["pop","kraft"],"The handle is cut into the bag itself."],["PB04","Gift Bags","bag",["pop","lux"],"Compact bags with ribbon or rope handles for gifting."],["PB05","Wide Gusset Paper Bags","bagw",["kraft"],"A broad base for boxes, clothing and bulky items."],["PB06","Paper Merchandise Bags","bagw",["lux"],"Mid-size retail bags for apparel and accessories."],["PB07","SOS Bags","sos",["kraft"],"Flat-bottom bags without handles for bakery and take-away."],["PB08","Paper Liquor & Wine Bags","wine",["other"],"Tall, narrow bags for one or two bottles."],["PB09","White Paper Bags","bag",["lux"],"Clean white bags that show off colour print."],["PB10","Paper Carrier Bags","bag",["kraft"],"Strong carrier bags for everyday shopping."],["PB11","Custom Paper Bag Tags","labels",["other"],"Custom paper bag tags printed with your logo and design, made to your size. Tags that hang from the bag handle, in kraft or white paper. Free 3D mockup and quote in 24 hours.","Custom Paper Bag Tags","Custom Paper Bag Tags | Paper Bag Tags Printed With Your Logo"]]},
    {"s":"reusable-bags","n":"Reusable Shopping Bags","d":"Fabric bags your customers carry again and again — cotton, canvas, jute and non-woven totes that keep your brand in use.","sh":"tote","tp":6,"pals":[6,1,0,3,4],"h":"Reusable shopping bag styles","ct":"Custom Printed Reusable Shopping Bags","i":"Fabric bags that customers use again and again, carrying your brand wherever they go.","tabs":[["pop","Most popular"],["wine","Wine bags"]],"specs":[["Fabric","Cotton, canvas, jute or non-woven"],["Print","Screen print or heat transfer"],["Handles","Short or long, stitched"],["Ships","Flat or folded"]],"st":[["RT01","Cotton Bag","tote",["pop"],"A classic tote in natural or dyed cotton."],["RT02","Canvas Bag","tote",["pop"],"Heavy canvas that carries more and lasts longer."],["RT03","Non-Woven Bag","tote",["pop"],"A light, low-cost bag for events and promotions."],["RT04","Woven Bag","tote",["pop"],"A tough woven polypropylene bag for heavy shopping."],["RT05","Jute Bag","tote",["pop"],"A natural fibre bag with a rustic look."],["RT06","Reusable Wine Bags","wine",["wine"],"A reusable bag sized for carrying bottles."],["RT07","Custom Wine Tote Bags","wine",["wine"],"A tote with dividers that holds several bottles."]]},
    {"s":"mailer-bags","n":"Mailer Shipping Bags","d":"Light, tough bags for shipping clothing and soft goods — poly, kraft paper and compostable mailers with peel-and-seal closures.","sh":"flat","tp":6,"pals":[0,1,6,3],"h":"Mailer shipping bag styles","ct":"Custom Printed Mailer Shipping Bags","i":"Light, tough shipping bags for apparel, books and soft goods, printed with your brand.","tabs":[["pop","Most popular"]],"specs":[["Material","Poly, kraft paper or compostable film"],["Closure","Peel-and-seal strip"],["Print","Up to full colour"],["Ships","Flat, in cartons"]],"st":[["MB01","Poly Shipping Mailer Bags","flat",["pop"],"Lightweight, waterproof self-seal bags for soft goods.",null,"Custom Poly Shipping Mailer Bags"],["MB02","Paper Shipping Mailer Bags","flat",["pop"],"Custom paper shipping bags and mailer bags for e-commerce brands. Strong kraft paper, made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.","Paper shipping bags","Custom Paper Shipping Mailer Bags"],["MB03","Bubble Shipping Mailers","flatp",["pop"],"Cushioned mailers for books, cosmetics and small electronics."]]},
    {"s":"pouches","n":"Flexible Pouches","d":"Barrier pouches that keep food, coffee and dry goods fresh — stand-up, flat-bottom, spouted and gusset pouches, printed in full colour.","sh":"pouch","tp":4,"pals":[0,1,4,5,2,6],"h":"Flexible pouch styles","ct":"Custom Printed Flexible Pouches Wholesale","i":"Printed pouches that protect the contents, stand out on the shelf and keep products fresh.","tabs":[["pop","Most popular"],["stand","Stand-up"],["flat","Flat & bags"]],"specs":[["Material","Laminated film or kraft"],["Closure","Zip-lock, tear notch, valve"],["Print","Digital or gravure"],["Ships","Flat, in cartons"]],"st":[["PO01","Stand Up Pouches","pouch",["pop","stand"],"Stand up pouches that stand on the shelf on their own base, with a zip seal to keep contents fresh. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces."],["PO02","Kraft Stand Up Pouches","pouch",["pop","stand"],"A natural kraft look with a food-safe lining."],["PO03","Flat Bottom Pouch Bag","pouch",["pop","stand"],"A box bottom bag with a flat base that stands firmly on the shelf, a boxy premium pouch for coffee, snacks and dry goods. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces."],["PO04","Flat Pouches","pouch",["pop","flat"],"Our flat pouches collection includes sachet styles for samples and single servings, printed in full colour. Made to your size, printed with your design. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces."],["PO05","Spouted Pouches","pouch",["stand"],"Pouches with a spout for liquids and sauces."],["PO06","Gusset Bags","pouch",["flat"],"Side gussets expand to hold more product."],["PO07","Tin-Tie Bags","pouch",["flat"],"Bags closed with a folding tin tie, popular for coffee and baked goods."]]},
    {"s":"corporate-packaging","n":"Corporate Packaging","d":"Branded gift boxes and kits for employees, clients and events — rigid and corrugated boxes with custom inserts, foil logos and ribbon.","sh":"gift","tp":5,"pals":[5,2,0,4,1],"h":"Corporate packaging styles","ct":"Custom Printed Corporate Gift Packaging","i":"Gift boxes, welcome kits and event packaging that put your company's brand in the hands of your team and your clients.","tabs":[["pop","Most popular"],["gift","Gift boxes"],["kits","Kits & mailers"],["extras","Bags, cards & extras"]],"specs":[["Boxes","Rigid or corrugated, fully printed"],["Inside","Custom inserts for every item"],["Finish","Foil logo, emboss, ribbon"],["Used for","Onboarding, client gifts, events, holidays"]],"st":[["CP01","Corporate Gift Boxes","mail",["pop","gift"],"A magnetic rigid gift box with your logo, for client and partner gifts."],["CP02","Employee Welcome Kit Box","mail",["pop","kits"],"A printed mailer box that holds a new hire's welcome items, sent to the office or to their home."],["CP03","Executive Gift Box","lid",["pop","gift"],"A heavy lift-off lid box with a foil logo for senior clients and VIP gifts."],["CP04","Holiday Gift Box","gift",["gift"],"A seasonal gift box for Eid, Christmas or year-end gifts to staff and clients."],["CP05","Event & Conference Kit","mail",["kits"],"A branded kit box for event giveaways, speaker gifts and attendee packs."],["CP06","Drawer Gift Box","drawer",["gift"],"A slide-out drawer box for pens, watches and other small premium gifts."],["CP07","Branded Gift Bags","bag",["extras"],"Printed paper bags for handing over gifts at events and meetings."],["CP08","Branded Thank-You Cards","flat",["extras"],"Printed cards with a message from the company, placed on top of the gift."],["CP09","Gift Box Inserts","insert",["extras"],"Die-cut inserts that hold every item of the kit in place."],["CP10","Presentation Folders","flatp",["extras"],"Printed folders for proposals, onboarding papers and event handouts."]]},
    {"s":"display-boxes","n":"POP Displays","d":"Counter, floor and pallet displays that sell at the point of purchase — printed corrugated displays, flat-packed and assembled on site.","sh":"disp","tp":2,"pals":[3,0,2,4,5],"h":"POP display styles","ct":"Custom Printed POP Display Boxes Wholesale","i":"Counter and floor displays that put your product in front of the customer at the point of sale.","tabs":[["pop","Most popular"],["floor","Floor"],["counter","Counter"]],"specs":[["Board","Printed corrugated"],["Sizes","Counter, half pallet, full pallet"],["Print","Full colour, inside and outside"],["Ships","Flat, assembled on site"]],"st":[["DB01","Counter Top Displays","disp",["pop","counter"],"Small displays that sit by the till and sell impulse products."],["DB02","Floor Displays","dispt",["pop","floor"],"Freestanding units for launches and promotions."],["DB03","Peg Hook Displays","disp",["pop","counter"],"Displays for products that hang on peg hooks."],["DB04","Dump Bin Display","disp",["pop","floor"],"Open, high-volume bins for loose products."]]},
    {"s":"labels-stickers","n":"Stickers and Labels","d":"Custom stickers, seals and labels on rolls or sheets — paper, kraft or vinyl, with matte, gloss or foil finishes for any pack.","sh":"labels","tp":0,"pals":[0,1,6,4],"h":"Sticker and label styles","ct":"Custom Printed Stickers and Labels","i":"Labels, seals and stickers that finish the pack, supplied on rolls or sheets.","tabs":[["pop","Most popular"],["roll","Rolls"],["sheet","Sheets"]],"specs":[["Material","Paper, kraft or vinyl"],["Finish","Matte, gloss or foil"],["Format","Rolls or sheets"],["Adhesive","Permanent or removable"]],"st":[["LS01","Custom Stickers","labels",["pop","sheet"],"Stickers in any shape and size to brand boxes and bags."],["LS02","Custom Labels","labels",["pop","roll"],"Labels on rolls for products, jars and bottles."],["LS03","Die-Cut Stickers","labels",["sheet"],"Cut to your exact shape, from circles to logos."],["LS04","Kiss-Cut Sticker Sheets","labels",["sheet"],"Several stickers on one sheet that peel off one by one."],["LS05","Clear Labels","labels",["roll"],"Transparent labels for a no-label look on glass and plastic."],["LS06","Seal Stickers","labels",["roll"],"Small stickers that seal boxes, bags and tissue."],["LS07","Bottle Labels","labels",["roll"],"Wrap-around labels for bottles, jars and tubes."],["LS08","Hang Tags","labels",["sheet"],"Card tags with a hole for string or ribbon."]]},
    {"s":"tissue-paper","n":"Tissue Paper and Liners","d":"Printed tissue, food-safe wraps and liners for presenting products — branded tissue, deli wraps and basket liners, cut to your size.","sh":"tissue","tp":4,"pals":[4,0,3,6,2],"h":"Tissue paper and liner styles","ct":"Custom Printed Tissue Paper and Liners","i":"Branded tissue for wrapping products, plus food-safe wraps and liners for bakeries, delis and restaurants.","tabs":[["pop","Most popular"],["print","Print layouts"],["liner","Food-safe liners"]],"specs":[["Paper","Tissue about 17 to 28 gsm, or food-safe greaseproof paper"],["Print","One to three colours, food-safe inks for liners"],["Size","Cut to your sheet size"],["Ships","Folded, flat sheets or interleaved"]],"st":[["TS01","Custom Printed Tissue Paper","tissue",["pop","print"],"Tissue printed with your logo or pattern for wrapping products."],["TS02","Horizontal Non-Position Printing","tissue",["pop","print"],"Your design repeats in straight rows across the sheet.",null,"Horizontal Non-Position Printed Tissue Paper"],["TS03","Diagonal Non-Position Printing","tissue",["print"],"Your design repeats on a diagonal for an all-over pattern.",null,"Diagonal Non-Position Printed Tissue Paper"],["TS04","Position Printing","tissue",["print"],"Your design is printed in a fixed spot on every sheet."],["TS05","Deli Wrap Paper","tissue",["liner","pop"],"A sheet for wrapping sandwiches, cheese and deli items."],["TS06","Greaseproof Paper","tissue",["liner","pop"],"Resists oil and grease so the paper does not soak through."],["TS07","Burger Wrap","tissue",["liner","pop"],"A sheet that holds a burger together and keeps it warm."],["TS08","Sandwich Wrap","tissue",["liner"],"A printed sheet sized for sandwiches and wraps."],["TS09","Basket Liner","tissue",["liner","pop"],"A printed sheet that lines baskets and trays for fries and snacks."],["TS10","Bakery Tissue","tissue",["liner"],"A light sheet for handling bread, pastries and cookies."],["TS11","Wax-Coated Sheet","tissue",["liner"],"A coated sheet that resists moisture."],["TS12","Printed Tray Liner","tissue",["liner"],"A branded sheet that fits a serving tray."],["TS13","Fries and Snack Paper","tissue",["liner"],"A small sheet for cones, cups and snack packs."],["TS14","Interleaved Deli Sheets","tissue",["liner","pop"],"Sheets stacked so one can be pulled at a time from a dispenser."]]},
    {"s":"packing-tape","n":"Packing Tape","d":"Custom printed tape to seal and brand your parcels — kraft, acrylic and hot-melt tape with your logo, in standard widths.","sh":"tape","tp":1,"pals":[1,0,2,3,6],"h":"Packing tape styles","ct":"Custom Printed Packing Tape Wholesale","i":"Branded tape that seals the box and shows your logo before the box is even opened.","tabs":[["pop","Most popular"],["paper","Paper"],["plastic","Plastic"]],"specs":[["Materials","Acrylic, hot-melt or paper"],["Print","One to three colours, repeating or all-over"],["Widths","Standard widths such as 48 mm and 72 mm"],["Core","Standard tape-gun cores"]],"st":[["PT01","Custom Printed Tape","tape",["pop","plastic"],"Your logo printed along a roll of packing tape."],["PT02","Custom Printed Kraft Tape","tape",["pop","paper"],"Kraft paper tape with your print, recyclable with the box."],["PT03","Custom Printed Reinforced Kraft Tape","tape",["pop","paper"],"Kraft tape with fibre reinforcement for heavy cartons.",null,"Custom Printed Reinforced Kraft Tape"],["PT04","Water-Activated Tape","tape",["paper"],"Paper tape that bonds to the box when wet."],["PT05","Fragile Warning Tape","tape",["plastic"],"High-visibility tape that asks handlers to take care."],["PT06","Tamper-Evident Tape","tape",["plastic"],"Shows a visible mark if the seal is opened."]]},
    {"s":"card-inserts","n":"Card Inserts","d":"Printed cards that add a personal note to every order — thank-you cards, postcards, discount and QR code cards on quality card.","sh":"flat","tp":0,"pals":[0,4,6,3,2],"h":"Card insert styles","ct":"Custom Printed Card Inserts Wholesale","i":"Thank-you cards, postcards and info cards that sit on top of the product and make the unboxing feel personal.","tabs":[["pop","Most popular"],["promo","Promotional"]],"specs":[["Stock","Uncoated, silk or textured card, 300 to 450 gsm"],["Print","Digital or offset, one or both sides"],["Finish","Foil, spot UV, rounded corners"],["Ships","Flat, packed in sets"]],"st":[["CI01","Custom Thank You Cards","flat",["pop"],"Printed cards that thank customers for their order."],["CI02","Custom Kraft Thank You Cards","flat",["pop"],"Thank-you cards on natural kraft card."],["CI03","Postcard Insert","flat",["pop"],"A full-colour postcard with your story or a photo."],["CI04","Discount Code Card","flat",["promo"],"A card with a code that brings customers back."],["CI05","QR Code Card","flat",["promo"],"A card with a QR code that links to a video or review page."],["CI06","Care Instructions Card","flat",["pop"],"How to use, wash or store the product."],["CI07","Gift Card Holder","flatp",["promo"],"A gift card insert that holds a gift card or voucher inside a folded card, printed with your design. Made to your size. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces."]]},
    {"s":"eco-packaging","n":"Eco-friendly Packaging","d":"Sustainable alternatives to standard packaging — recycled board, compostable mailers and plastic-free options with soy and water-based inks.","sh":"rsc","tp":1,"pals":[1,6,0,1],"h":"Eco-friendly packaging","ct":"Custom Printed Eco-Friendly Packaging","i":"Recycled, compostable and plastic-free options for brands that want a lighter footprint.","tabs":[["pop","Most popular"],["boxes","Boxes & inserts"],["mailers","Mailers & pouches"],["other","Bags, tissue & labels"]],"specs":[["Materials","Recycled board, kraft, pulp, plant-based film"],["Inks","Soy or water-based"],["Coatings","Aqueous"],["End of life","Recyclable or compostable, depending on style"]],"st":[["EP01","Eco Product Boxes","tuck",["pop","boxes"],"Product cartons made from recycled or responsibly sourced board."],["EP02","Eco Shipping Boxes","rsc",["pop","boxes"],"Shipping boxes made from recycled corrugated board."],["EP03","Compostable Mailers","flat",["pop","mailers"],"Plant-based mailers that break down in composting."],["EP04","Eco Luxury Boxes","lid",["boxes"],"Premium rigid boxes with recycled board and paper wraps."],["EP05","Eco Box Inserts","insert",["boxes"],"Paper and pulp inserts that replace foam and plastic."],["EP06","Recycled Poly Mailers","flat",["mailers"],"Poly mailers made with recycled plastic content."],["EP07","Recycled Pouches","pouch",["mailers"],"Pouches made with recycled material content."],["EP08","Compostable Pouches","pouch",["mailers"],"Plant-based pouches for compostable food packaging."],["EP09","Eco Shopping Bags","bag",["pop","other"],"Paper and fabric bags made from recycled or natural materials."],["EP10","Recycled Tissue Paper","tissue",["other"],"Tissue made from recycled fibre with soy-based inks."],["EP11","Compostable Stickers & Labels","labels",["other"],"Compostable product labels and stickers for food, cosmetics and retail brands. Printed on compostable paper and film, made to your size, with your design. Compostable packaging labels for boxes, bags and pouches. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.","Compostable product labels and stickers","Custom Compostable Labels and Stickers"]]},
    {"s":"cup-sleeves","n":"Cup Sleeves","d":"Printed sleeves for hot and cold drink cups — kraft, white and corrugated sleeves that keep hands cool and put your brand on every cup.","sh":"cupsleeve","tp":1,"pals":[1,0,3,6,4],"h":"Cup sleeve styles","ct":"Custom Printed Cup Sleeves Wholesale","i":"Printed sleeves that keep hands cool and put your brand on every takeaway cup.","tabs":[["pop","Most popular"],["hot","Hot drinks"],["eco","Eco"],["promo","Promotional"]],"specs":[["Stock","Kraft or white paperboard, or corrugated for insulation"],["Print","Digital or offset, full colour"],["Fits","Small to large paper cups, sized to your cup"],["Ships","Flat-packed"]],"st":[["CS01","Classic Cup Sleeve","cupsleeve",["pop","hot"],"A simple printed paperboard sleeve that wraps a standard hot cup."],["CS02","Kraft Cup Sleeve","cupsleeve",["pop","hot","eco"],"Natural kraft board with a one or two colour print for a café look."],["CS03","Corrugated Insulated Sleeve","cupsleeve",["pop","hot"],"Corrugated cup sleeves with a ribbed layer that keeps heat off the hand for very hot drinks. Printed with your brand, made to your size. Free 3D mockup and quote in 24 hours, wholesale from 250 pieces.",null,"Custom Corrugated Insulated Cup Sleeves"],["CS04","Recycled Paperboard Sleeve","cupsleeve",["pop","eco"],"A sleeve made from recycled board, with water-based inks.",null,"Custom Recycled Paperboard Cup Sleeves"],["CS05","Full-Wrap Sleeve","cupsleeve",["pop","hot"],"Wraps most of the cup, leaving room for large artwork."],["CS06","Half-Wrap Sleeve","cupsleeve",["hot"],"A shorter band for a lighter, lower-cost look."],["CS07","Window Cut-Out Sleeve","cupsleeve",["promo"],"A cut-out that shows the cup or the drink name through the sleeve."],["CS08","Tear-Off Coupon Sleeve","cupsleeve",["promo"],"A sleeve with a perforated coupon the customer can tear off and keep."],["CS09","Seasonal Print Sleeve","cupsleeve",["promo"],"Limited-run designs for holidays, events and menu launches."],["CS10","Glue-Free Locking Sleeve","cupsleeve",["pop","eco"],"Slots together without glue, so it is easier to recycle."]]}
  ];
  var IND = [
    ["apparel","Fashion & Apparel","Mailer bags, shopping bags and boxes for clothing brands.","bag",2,["mailer-bags","paper-bags","corrugated-boxes","folding-cartons","rigid-boxes","tissue-paper","labels-stickers"],"Apparel packaging should be light to ship and make opening the parcel part of the brand.",[["Light and cheap to ship","Mailer bags keep dimensional weight and postage low."],["Brand the unboxing","Printed bags and stickers add a finishing touch."],["Plan for returns","Choose a mailer or box that can be resealed for easy returns."]]],
    ["bakery","Bakery & Cake","Boxes and bags for cakes, pastries and take-away.","tray",3,["folding-cartons","paper-bags","corrugated-boxes","tissue-paper","labels-stickers"],"Bakery packaging needs to carry delicate, sometimes greasy products and show them off.",[["Grease resistance","Coated or lined board stops grease marks showing through."],["Windows sell","A film window lets customers see the cake or pastry inside."],["Easy to carry","Handles and sturdy bases help heavier boxes travel safely."]]],
    ["beer-liquor","Beer & Liquor","Carriers, shippers and gift boxes for beer and spirits.","rsc",3,["corrugated-boxes","rigid-boxes","box-inserts","paper-bags","labels-stickers","folding-cartons"],"Bottles are heavy and fragile, and premium spirits are judged by the box before the bottle.",[["Protect every bottle","Dividers and inserts stop glass from knocking together in transit."],["Premium presentation","Rigid boxes with foil and emboss suit gift-grade spirits."],["Check label rules","Leave room for alcohol content, warnings and origin details your market requires."]]],
    ["beverage","Beverage","Cartons, carriers and shippers for drinks brands.","auto",2,["folding-cartons","corrugated-boxes","labels-stickers","box-inserts","cup-sleeves","rigid-boxes"],"Custom beverage boxes, cartons, carriers and shippers for drinks brands. Drinks packaging has to carry weight, resist moisture and stand out in a fridge or on a shelf. Wholesale from 250 pieces, free 3D mockup and quote in 24 hours.",[["Moisture matters","Coated board and the right varnish help packs survive chillers and condensation."],["Multi-packs","Carriers and sleeves bundle cans and bottles for retail."],["Label space","Plan for nutrition panels, barcodes and recycling marks."]],"Custom Beverage Boxes | Cartons, Carriers and Shippers","Custom beverage boxes"],
    ["candles","Candle","Strong cartons, inserts and gift boxes for candles.","tuck",5,["folding-cartons","rigid-boxes","box-inserts","corrugated-boxes","labels-stickers","tissue-paper"],"Candles are heavy and breakable, so the pack has to protect them and still feel like a gift.",[["Weight matters","Choose a sturdy board and a secure base for heavier jars."],["Stop movement","Inserts keep jars from knocking against each other in shipping."],["Gift-ready finish","Foil and embossing add a finishing touch."]]],
    ["candy-sweets","Candy & Sweets","Bright boxes, pouches and bags for confectionery.","pillow",3,["folding-cartons","pouches","paper-bags","display-boxes","rigid-boxes","box-inserts"],"Sweets packaging sells on colour and fun, and still has to meet food-contact rules.",[["Food-safe materials","Ask for food-safe inks, coatings and inner liners."],["Shelf impact","Counter displays and bold colours drive impulse buys."],["Seasonal runs","Short digital runs make holiday designs affordable."]]],
    ["cannabis","Cannabis","Compliant cartons, pouches and labels where cannabis is legal.","auto",6,["folding-cartons","pouches","mailer-bags","labels-stickers","rigid-boxes","box-inserts"],"Where cannabis is legal, packaging has strict rules on child resistance, labelling and appearance.",[["Know local rules","Requirements differ by country and state, so confirm what yours needs before you design."],["Child resistance","Some markets require certified child-resistant closures."],["Plain options","Some markets limit colours and imagery, so plan the design around that."]]],
    ["chocolate","Chocolate","Sleeves, gift boxes and inserts for chocolate makers.","gift",5,["folding-cartons","rigid-boxes","box-inserts","paper-bags","tissue-paper","labels-stickers"],"Chocolate packaging supplies for makers and brands: sleeves, gift boxes and inserts that protect a delicate, heat-sensitive product and make it feel like a treat. Wholesale from 250 pieces, free 3D mockup and quote in 24 hours.",[["Hold each piece","Fitted inserts keep pralines and truffles in place."],["Premium finish","Foil, emboss and soft-touch make bars and boxes feel special."],["Food contact","Use food-safe liners where chocolate touches the pack."]],"Chocolate Packaging Supplies | Custom Chocolate Boxes and Sleeves","Chocolate packaging supplies"],
    ["coffee","Coffee","Pouches, cartons and gift boxes for coffee roasters.","pouch",1,["pouches","folding-cartons","paper-bags","rigid-boxes","cup-sleeves","labels-stickers"],"Coffee packaging has to keep aroma in and air out, and tell the story of the roast.",[["Valves for coffee","One-way degassing valves let gas out and keep air out."],["Gift sets","Rigid or drawer boxes suit tasting sets and subscription gifts."],["Natural look","Kraft stock suits earthy, small-batch brands."]]],
    ["cosmetics","Cosmetics","Boxes and bags that make beauty products look as good as they feel.","tuck",4,["folding-cartons","rigid-boxes","paper-bags","box-inserts","labels-stickers","tissue-paper"],"Cosmetics packaging has to protect fragile bottles and jars and still look premium on the shelf.",[["Protect the product","Inserts and snug folding cartons keep glass and pumps from rattling in transit."],["Make it feel premium","Soft-touch coating, foil and emboss add a luxury finish to small boxes."],["Think about shelf size","Smaller, right-sized cartons help products stand out in tight retail displays."]]],
    ["ecommerce","E-Commerce","Mailer boxes, bags and inserts for online orders.","rsc",1,["corrugated-boxes","mailer-bags","box-inserts","labels-stickers","packing-tape","tissue-paper"],"E-commerce packaging has to ship well, cost little to send and make a good first impression.",[["Right-size it","Smaller boxes cut void fill and dimensional-weight charges."],["Protect on the way","Pick board strength for the weight and the courier route."],["Make unboxing a moment","Print the inside of the box and add a thank-you sticker."]]],
    ["electronics","Electronics","Protective boxes and inserts for devices and accessories.","mail",1,["corrugated-boxes","box-inserts","folding-cartons","rigid-boxes","mailer-bags"],"Electronics packaging has to survive transit and make the product look worth its price.",[["Cushion it","Foam or moulded pulp inserts absorb knocks in transit."],["Fit exactly","Custom dimensions leave no empty space for the product to move."],["Show the specs","Leave room for icons, model numbers and compliance marks."]]],
    ["food","Food","Pouches, cartons and bags for packaged food.","pouch",0,["pouches","folding-cartons","corrugated-boxes","paper-bags","labels-stickers","tissue-paper"],"Premium food packaging supplies, ordered online and made to your size. Food packaging protects freshness, carries your story and has to meet food-contact rules where you sell. Wholesale quantities from 250 pieces, free 3D mockup and quote in 24 hours.",[["Check food contact","Ask for food-safe inks and coatings, and board approved for food contact where needed."],["Keep it fresh","Barrier pouches and zip closures protect taste and shelf life."],["Plan the label space","Leave room for ingredients, barcodes and legal text in the artwork."]],"Custom Food Packaging Supplies, Wholesale","Premium food packaging supplies"],
    ["gift","Gift","Rigid boxes, bags and tissue for gifting.","gift",4,["rigid-boxes","paper-bags","tissue-paper","card-inserts","folding-cartons","labels-stickers"],"Gift packaging is the first thing the recipient sees, so it should feel considered.",[["Make opening special","Magnetic lids, ribbons and tissue add to the moment."],["Add a message","A printed card insert makes the gift personal."],["Ready to give","Bags and boxes that need no extra wrapping save time."]]],
    ["jewelry","Jewelry","Rigid boxes, inserts and bags for small, valuable items.","gift",5,["rigid-boxes","folding-cartons","box-inserts","paper-bags","labels-stickers"],"Jewelry packaging is small, careful and meant to be kept.",[["Hold it in place","Foam or card inserts stop small pieces sliding around."],["Premium touches","Rigid boxes with ribbon or magnetic closures feel like a gift."],["Small and light","Compact boxes keep shipping costs down."]]],
    ["pets","Pets","Pouches, cartons and mailers for pet food and accessories.","pouch",6,["pouches","folding-cartons","corrugated-boxes","mailer-bags","labels-stickers","display-boxes"],"Pet packaging has to keep treats fresh, survive shipping and appeal to the owner.",[["Resealable pouches","Zip closures keep treats fresh after opening."],["Strong for heavy food","Choose board and film strength for the weight."],["Clear information","Leave room for feeding guides and ingredients."]]],
    ["pharmaceutical","Pharmaceutical","Cartons, labels and inserts for health products.","auto",0,["folding-cartons","labels-stickers","card-inserts","box-inserts","corrugated-boxes"],"Small batch packaging for pharmaceutical and parenteral use, made to your size from 250 pieces. Pharmaceutical packaging carries required information and must show it has not been opened.",[["Required text","Plan space for dosage, warnings, batch and expiry details."],["Tamper evidence","Seals and glued ends show the pack is intact."],["Leaflets","Folded information leaflets fit inside the carton."]],"Custom Pharmaceutical Packaging, Small Batch","Custom packaging for pharmaceutical brands, small batches welcome"],
    ["presentation","Presentation","Folders, rigid boxes and inserts for kits and presentations.","mail",2,["rigid-boxes","box-inserts","card-inserts","folding-cartons","tissue-paper","paper-bags"],"Presentation packaging makes samples, kits and proposals look like they matter.",[["Hold every item","Custom inserts keep samples and documents in place."],["Book-style boxes","A box that opens like a book suits kits and launches."],["Brand inside and out","Print the inside of the lid for a memorable reveal."]]],
    ["restaurant","Restaurant","Take-out boxes, bags, liners and cup sleeves.","tray",3,["folding-cartons","paper-bags","tissue-paper","cup-sleeves","corrugated-boxes","labels-stickers"],"Restaurant packaging keeps food hot, holds up to grease and carries your brand out the door.",[["Grease resistance","Coated board and greaseproof liners stop oil showing through."],["Keep it warm","Choose structures that hold heat for delivery."],["Brand every order","Printed bags, sleeves and liners turn take-out into advertising."]]],
    ["retail","Retail","Shelf-ready cartons, displays and shopping bags.","disp",2,["folding-cartons","display-boxes","paper-bags","labels-stickers","reusable-bags"],"Retail packaging has a few seconds on the shelf to catch the eye and explain the product.",[["Shelf impact","Bold front panels and displays help products get noticed."],["Retail-ready","Shelf trays and displays go straight from the box to the shelf."],["Barcodes and info","Plan space for barcodes and required labels."]]],
    ["shipping-mailer","Shipping & Mailer","Mailer boxes, shippers and bags for parcels.","mail",1,["corrugated-boxes","mailer-bags","box-inserts","packing-tape","labels-stickers","tissue-paper"],"Shipping packaging has to survive couriers and keep postage costs down.",[["Right-size it","Smaller boxes cut void fill and dimensional-weight charges."],["Strength for the route","Pick flute and wall strength for the weight and distance."],["Seal it with your brand","Printed tape and mailers turn every parcel into a billboard."]]],
    ["soap","Soap","Sleeves, cartons and wraps for soap and bath products.","sleeve",0,["folding-cartons","tissue-paper","labels-stickers","eco-packaging","rigid-boxes"],"Soap packaging should protect the bar, let it breathe where needed and look natural.",[["Sleeves and wraps","A printed sleeve or paper wrap shows off the bar and uses little material."],["Natural materials","Kraft and recycled board suit handmade brands."],["Ingredient labels","Leave room for ingredients and weight."]]],
    ["toy","Toy","Display boxes, cartons and inserts for toys and games.","traydisp",3,["folding-cartons","display-boxes","box-inserts","corrugated-boxes","labels-stickers","rigid-boxes"],"Toy packaging should show the product, survive handling and meet safety labelling rules.",[["Show the toy","Windows and display boxes let children see what is inside."],["Hold the parts","Inserts keep pieces secure and easy to put back."],["Safety labels","Plan space for age warnings and safety marks."]]],
    ["tea","Tea","Pouches, cartons and gift boxes for loose tea and tea bags.","pouch",7,["pouches","folding-cartons","rigid-boxes","labels-stickers","box-inserts","paper-bags"],"As a tea packaging supplier, Boxenza makes pouches, cartons and gift boxes for loose tea and tea bags. Tea packaging has to keep leaves fresh and dry and suit the character of the blend. Wholesale from 250 pieces, free 3D mockup and quote in 24 hours.",[["Keep it fresh","Barrier pouches and lined cartons protect aroma and keep moisture out."],["Gift sets","Rigid boxes with inserts suit tasting collections."],["Natural look","Kraft and soft colours suit artisan blends."]]],
    ["window","Window","Boxes with clear windows that show the product.","traydisp",4,["folding-cartons","corrugated-boxes","rigid-boxes","display-boxes","box-inserts","tissue-paper"],"Window packaging lets customers see the product before they buy, which builds trust on the shelf.",[["Frame the product","Place the window where the best part of the product shows."],["Film choice","Clear film comes in standard and plant-based options."],["Protect what shows","Inserts keep the product centred behind the window."]]],
    ["wine","Wine","Wine boxes, bottle bags and shippers.","wine",1,["rigid-boxes","paper-bags","corrugated-boxes","box-inserts","labels-stickers","tissue-paper"],"Wine packaging protects glass bottles and often doubles as the gift wrap.",[["Bottle protection","Inserts and dividers keep bottles from moving."],["Gift-ready","Rigid wine boxes and bottle bags suit gifting."],["Ship safely","Corrugated shippers with cells survive courier handling."]]],
    ["automotive","Automotive","Strong cartons and inserts for parts and accessories.","rsc",7,["corrugated-boxes","box-inserts","labels-stickers","folding-cartons","packing-tape","mailer-bags"],"Automotive packaging has to carry heavy, oddly shaped parts without damage.",[["Heavy-duty board","Double-wall corrugated handles weight and long routes."],["Fit the part","Custom foam or corrugated inserts hold each part still."],["Clear labelling","Part numbers and barcodes speed up handling."]]],
    ["supplements","Supplements","Cartons, pouches and mailers for health products.","auto",0,["folding-cartons","pouches","box-inserts","mailer-bags","labels-stickers","corrugated-boxes"],"Supplement packaging carries a lot of required text and has to look trustworthy.",[["Space for text","Plan room for supplement facts, warnings and batch codes."],["Tamper evidence","Seals and glued ends show the pack has not been opened."],["Subscription friendly","Slim cartons and mailers suit monthly deliveries."]]]
  ];
  var SVC = [
    ["structural-design","Structure Design & Engineering","Structures designed around your product.","auto",0,"Tell us what you are packing and how it will travel. We design a structure that fits the product, protects it and keeps material use down.",[["Custom dielines","Built to your exact product dimensions."],["Fit and protection","Wall strength, inserts and closures chosen for how the box will be handled."],["Right-sizing","Less empty space means lower material and shipping costs."],["Production-ready files","Dielines prepared for printing and cutting."]]],
    ["artwork-design","Packaging Artwork Design","Your brand, placed on the structure.","tuck",4,"Send a logo or a rough idea and we place it on the dieline, then refine it until the pack looks right.",[["Artwork on dieline","Your logo and graphics placed on the exact structure."],["Colour guidance","Help choosing Pantone or CMYK colours that print well."],["Print checks","We check bleed, safe areas and resolution before anything goes to press."],["Revisions","Review a proof and request changes before approval."]]],
    ["sample-prototyping","Sample & Prototyping","Hold your packaging before the full run.","gift",5,"Order a physical sample made from your chosen material, so you can check the size, feel and fit with your real product before production.",[["Plain samples","An unprinted sample to test size and structure."],["Printed prototypes","A short printed run to check colours and finishes."],["Fit check","Test the box with your real product and inserts."],["Changes before production","Adjust size or materials before the full order."]]],
    ["digital-proofs","Digital Proofs","See your design before it prints.","mail",1,"Check your design on the pack before anything goes to print. A digital proof shows size, layout and artwork placement.",[["Flat proof","A flat view of the artwork on the dieline."],["3D preview","A 3D view of the finished pack."],["Approval before print","Nothing is printed until you approve the proof."],["Adjustments","We update the design from your feedback."]]]
  ];
  var OPTS = {
    "mat": [
      "Materials",
      [
        [
          "SBS C1S",
          "Bleached white paperboard, coated on one side for high-quality print.",
          1,
          "#ffffff"
        ],
        [
          "SBS C2S",
          "Bleached white paperboard, coated on both sides.",
          1,
          "#ffffff"
        ],
        [
          "CCNB duplex",
          "Recycled board with a white printing surface.",
          1,
          "#efede7"
        ],
        [
          "Natural kraft",
          "Brown kraft board, an earthy look that prints well in dark inks.",
          1,
          "#c9a876"
        ],
        [
          "White kraft",
          "Bleached kraft with a clean surface for colour print.",
          1,
          "#faf7f0"
        ],
        [
          "Black kraft",
          "Dyed kraft for bold, premium looks.",
          1,
          "#1a1a1a"
        ],
        [
          "Corrugated E-flute",
          "Thin flute for retail-ready boxes with fine print.",
          1,
          "#d6bd8f"
        ],
        [
          "Corrugated B-flute",
          "Thicker flute for shipping strength.",
          1,
          "#c9ab7c"
        ],
        [
          "Textured paper",
          "Wrapping paper with a tactile surface for rigid boxes.",
          1,
          "#efe8d8"
        ],
        [
          "Metallic paper",
          "A reflective, laminated surface for standout packs.",
          0,
          "linear-gradient(135deg, #cfcfcf, #f2f2f2 45%, #a9a9a9)"
        ]
      ]
    ],
    "print": [
      "Printing",
      [
        [
          "Digital print",
          "No plates, so short runs stay affordable.",
          0,
          "linear-gradient(90deg, #00aeef 0 25%, #ec008c 25% 50%, #fff200 50% 75%, #1a1a1a 75%)"
        ],
        [
          "Offset print",
          "Best colour consistency and unit price on large runs.",
          0,
          "linear-gradient(90deg, #f43f5e, #f59e0b, #10b981, #3b82f6)"
        ],
        [
          "Pantone matching",
          "Exact brand colours from specific ink formulas.",
          0,
          "#d21f66"
        ],
        [
          "Pantone metallic",
          "Metallic spot colours for a rich shine.",
          0,
          "linear-gradient(135deg, #b8860b, #ffd700 45%, #8b6508)"
        ],
        [
          "Soy-based ink",
          "Vegetable-oil ink with vivid colour.",
          1,
          "#7c9a3d"
        ],
        [
          "Water-based ink",
          "Low-VOC ink with a lighter footprint.",
          1,
          "#8ecae6"
        ]
      ]
    ],
    "fin": [
      "Finishes",
      [
        [
          "Hot foil stamping",
          "Metallic foil pressed on with heat, for logos and accents.",
          0,
          "linear-gradient(135deg, #d4af37, #f9e08a 45%, #b8860b)"
        ],
        [
          "Cold foil",
          "Foil applied with UV adhesive, good for fine detail.",
          0,
          "linear-gradient(135deg, #cfcfcf, #f2f2f2 45%, #a9a9a9)"
        ],
        [
          "Blind emboss",
          "Raised detail pressed from behind.",
          0,
          "linear-gradient(180deg, #ffffff, #e9e9e9)"
        ],
        [
          "Blind deboss",
          "Pressed-in detail you can feel.",
          0,
          "linear-gradient(180deg, #c9c9c9, #ececec)"
        ],
        [
          "Spot UV",
          "Gloss on selected areas against a matte ground.",
          0,
          "linear-gradient(90deg, #d8d8d8 50%, #ffffff 50%)"
        ],
        [
          "Window patch",
          "A film-covered cut-out that shows the product.",
          0,
          "linear-gradient(135deg, #eef4f8, #c9dce9)"
        ]
      ]
    ],
    "coat": [
      "Coatings & lamination",
      [
        [
          "Aqueous coating",
          "Water-based, fast-drying, gloss or matte.",
          1,
          "#a8cfe3"
        ],
        [
          "UV coating",
          "Cured with ultraviolet light for a hard, glossy finish.",
          0,
          "linear-gradient(115deg, #ffffff 30%, #e3eef5 50%, #ffffff 70%)"
        ],
        [
          "Soft-touch lamination",
          "A velvety surface that resists fingerprints.",
          0,
          "#d3cfc7"
        ],
        [
          "Anti-scratch lamination",
          "Protects dark, heavy-ink designs from scuffs.",
          0,
          "#262626"
        ],
        [
          "Varnish",
          "Gloss, satin or matte clear coat.",
          0,
          "linear-gradient(115deg, #efefef, #d5d5d5)"
        ],
        [
          "Matte or gloss lamination",
          "A film layer that adds strength and shine or calm.",
          0,
          "linear-gradient(115deg, #c4c4c4 0 48%, #ffffff 48% 62%, #e8e8e8 62%)"
        ]
      ]
    ]
  };
  var MOQROWS = [
    ["Product packaging (folding cartons)","folding-cartons","1,000","boxes","Digital printing can allow lower minimums."],
    ["Corrugated boxes","corrugated-boxes","500","boxes","Shipping and mailer boxes, per design."],
    ["Rigid boxes","rigid-boxes","500","boxes","Gift and premium boxes."],
    ["Paper bags","paper-bags","1,000","bags","Handle type and finish can change the minimum."],
    ["Gusset bags","paper-bags","5,000","bags","Food and retail bags, per size."],
    ["Reusable bags","reusable-bags","1,000","bags","Depends on the fabric and print method."],
    ["Stand-up pouches","pouches","5,000","pouches","Per size, material and design."],
    ["Kraft pouches","pouches","5,000","pouches","Per size and design."],
    ["Floor and counter displays","display-boxes","250","displays","Per design."],
    ["Cardboard inserts","box-inserts","1,000","inserts","Usually ordered with the box they fit."],
    ["Molded pulp inserts","box-inserts","5,000","inserts","Needs a tool, so a higher minimum."],
    ["Food-grade paper inserts","box-inserts","5,000","inserts","Per size and design."],
    ["Food-grade boxes","folding-cartons","2,500","boxes","Food-safe board and coating."],
    ["Cup sleeves","cup-sleeves","5,000","sleeves","Per design."],
    ["Labels and stickers","labels-stickers","1,000","labels","Per design and per size."],
    ["Kraft paper mailers","mailer-bags","5,000","mailers","Per size and design."],
    ["Poly mailers","mailer-bags","5,000","mailers","Per size and design."],
    ["Bubble mailers","mailer-bags","5,000","mailers","Per size and design."],
    ["Recycled bubble mailers","eco-packaging","5,000","mailers","Recycled materials, per size."],
    ["Corporate packaging","corporate-packaging","500","boxes","Per design; one kit can mix several items."],
    ["Packing tape","packing-tape","500","rolls","Printed tape, per design."],
    ["Tissue paper","tissue-paper","5,000","sheets","Printed tissue, per design."],
    ["Food-safe liners","tissue-paper","5,000","sheets","Food-safe paper, per design."],
    ["Card inserts","card-inserts","250","cards","Per design and size."]
  ];
  var PTROWS = [["Product packaging (folding cartons)","folding-cartons","15 to 20"],["Corrugated boxes","corrugated-boxes","15 to 20"],["Rigid boxes","rigid-boxes","25 to 30"],["Box inserts","box-inserts","15 to 20"],["Paper shopping bags","paper-bags","15 to 25"],["Reusable shopping bags","reusable-bags","20 to 25"],["Mailer shipping bags","mailer-bags","15 to 20"],["Flexible pouches","pouches","15 to 20"],["Corporate packaging","corporate-packaging","20 to 25"],["POP displays","display-boxes","25 to 30"],["Stickers and labels","labels-stickers","10 to 15"],["Tissue paper and liners","tissue-paper","15 to 20"],["Packing tape","packing-tape","15 to 20"],["Card inserts","card-inserts","10 to 15"],["Eco-friendly packaging","eco-packaging","15 to 25"],["Cup sleeves","cup-sleeves","15 to 20"]];
  var BLOG = [
    [
      "what-is-a-dieline",
      "What is a dieline and why your packaging needs one",
      "The flat template behind every box and bag.",
      [
        "A dieline is the flat template of a package. It shows where the material is cut, where it is folded and how much extra artwork needs to run past the edge so nothing shows white after trimming.",
        { img: "/photos/FC01-d.jpg", cap: "The dieline for a tuck end carton — cut lines, fold lines and glue flaps, drawn to your exact size." },
        { h: "What is on a dieline?" },
        "A dieline is a technical drawing of the finished package laid flat. It marks the cut lines where the board is trimmed, the fold lines where it bends, and the glue flaps that hold the box together. It also shows the bleed area, the strip of artwork that runs past the cut edge, and the safe area, the space inside the edges where logos and text stay clear of folds and trimming. Without these marks, the printer is guessing where your design ends and the box begins. Most dielines are drawn as a vector file, so the printer can scale them exactly and cut them on a plotter or a die, and when you approve the proof, that same file guides the cutting and creasing of every box in your order.",
        "Every style has its own dieline. A tuck end carton, a mailer box, a sleeve and a rigid lid box all fold differently, so a template for one cannot be reused for another. Even the same style needs a new dieline when the size changes, because the fold positions and glue flaps move with the dimensions. That is why a dieline is always built to your exact size, not picked from a shelf of standard sizes.",
        "The dieline also notes the material and the grain direction of the board. Paperboard has a grain, like wood, and it folds cleanly along the grain but can crack across it, so the fold lines are planned around how the board bends. The dieline may also mark where a window is cut, where a handle is attached, or where an insert sits, so every part of the pack is made from the same plan.",
        { h: "Why the dieline decides the fit" },
        "Always ask for a dieline built to the inside size of your product, not a stock size that is close. A few millimetres of difference decides whether the product rattles or fits snugly.",
        "Board thickness also takes up space. The inside of a box is always a few millimetres smaller than the outside, because the board itself has thickness, and folded flaps add layers at the corners. When you measure your product, the dieline is built from those inside dimensions, so the finished box fits the way you expect. If the product is fragile or heavy, the dieline can also include space for an insert that holds it still.",
        "A snug fit is the goal, but too tight is as bad as too loose. A box that is too small can crush a corner or tear at the fold when the product is pushed in, while a box that is too large lets the product rattle and arrive scuffed. The right dieline leaves just enough room to slide the product in and out without force, and a physical sample is the best way to check that before a full run.",
        { h: "Bleed, safe areas and folds" },
        "Bleed is the extra artwork that runs past the cut edge, usually a few millimetres on every side. Cutting is never exact to the fraction of a millimetre, so without bleed a tiny shift would leave a white hairline along the edge of your box. Keep anything important, like logos, text and barcodes, inside the safe area, well away from cut lines and folds, where it will never be trimmed off or hidden in a crease.",
        "Artwork is placed on the dieline so the print lines up once the box is folded and glued. A logo that looks centred on a flat file can end up across a fold if it is not placed on the real template.",
        { h: "How to check a dieline before printing" },
        "Before anything is printed, check a proof of the artwork on the dieline. It is much cheaper to move a logo on a screen than on ten thousand boxes.",
        "On the proof, check the dimensions against your real product, not against the size you guessed at the start. Check that fold lines sit where the box should bend, that artwork does not cross a fold, and that text is spelled correctly. If the pack has a window, check that the product shows through it. A 3D mockup helps you see the finished box before anything is printed, and for a first order a physical sample lets you hold it in your hands.",
        "At Boxenza, your dieline is built from the dimensions you send with your quote. We place your artwork on it, send you a free 3D mockup and a digital proof, and production only starts after you approve it. If you already have a dieline from another supplier, send it with your artwork and we will check it against your product size before we print."
      ],
      "What a dieline is, how artwork is placed on it, and why the right size and a checked proof save costly reprints — with a real dieline diagram.",
      "/photos/FC01-d.jpg",
      "contain"
    ],
    [
      "digital-vs-offset",
      "Digital or offset printing: which suits you?",
      "Two ways to print, and when each one makes sense.",
      [
        "Digital printing uses no plates. The file goes straight to the press, which makes it a good fit for short runs, several versions of one design and quick samples.",
        { img: "/photos/FC01-1.jpg", cap: "A folding carton printed in full colour. Digital and offset print the same artwork — only the press changes." },
        { h: "How digital printing works" },
        "Digital printing works like a very large, very precise office printer. The artwork file goes straight to the press, so there is almost no setup: no plates to make, no long calibration. That makes it fast to start and cheap for small quantities, and it makes it easy to print several versions of one design in a single run, for example different flavours, languages or seasonal artwork. It is also the natural choice for samples and prototypes, because you can print a handful of boxes to check the design before you commit to a full order.",
        "Digital presses also handle variable data, so every box in a run can carry a different code, name or design without slowing the press down. That is useful for personalised gift boxes, numbered editions and QR codes that link each box to a different page. The print quality of modern digital presses is close to offset for most packaging, though very large areas of flat colour can show a slight banding that offset avoids.",
        { h: "How offset printing works" },
        "Offset printing uses a plate for each colour. Setting it up costs more, but the price per unit drops as the quantity grows, and it gives very consistent colour, including exact Pantone matches.",
        "Offset is the traditional press method. Each colour gets its own plate, and the ink is transferred from plate to blanket to board. Setting up takes longer and costs more, but once the press is running it prints fast and the colour stays the same from the first box to the ten-thousandth. That consistency is why offset is the standard for large runs of retail packaging, where every box on the shelf should look identical.",
        { h: "Cost: when each one wins" },
        "A common approach is to start with digital while you test a design and a market, then move to offset once the quantity justifies it.",
        "The trade-off is simple. Digital has almost no setup cost, so the price is mostly the cost of printing each box, which makes short runs affordable. Offset has a real setup cost, for plates and press time, which is spread across the whole order, so the more boxes you print, the less each one costs. For a few hundred boxes, digital is usually the cheaper choice. For several thousand, offset usually wins. If you are not sure where your quantity falls, ask for a quote both ways and compare the landed price, not just the print price.",
        "Changing the design is also cheaper with digital. Because there are no plates, a new version is just a new file. With offset, every change means new plates and a new setup. That matters if you test new artwork often, run limited editions, or sell the same product under several brands.",
        "Many brands use digital for a first run and offset for the reorders. A short digital run lets you test the design on a real shelf, gather feedback, and fix anything that does not work, before you pay for plates. Once the design is settled and the quantity grows, the same artwork moves to offset without being redrawn, because the dieline and the print file stay the same and only the press changes, so nothing is lost in the move.",
        "Lead time is part of the cost too. Digital runs can often start within days of approval, because there is no plate-making step. Offset needs plates made and the press set up, so it takes longer to start, though it prints faster once it is running. If you have a launch date, tell your supplier early so the method fits the deadline.",
        { h: "Colour, quality and finishes" },
        "If colour accuracy is critical to your brand, check the digital proof carefully before you approve it.",
        "Offset can print exact Pantone spot colours, which is how brands keep their colour identical across every product and every print run. Digital prints in CMYK, which can match most Pantone colours closely, but not exactly, and the match can shift slightly between runs. If your brand colour is sacred, offset is the safer choice. If it is close enough, digital will do. Either way, finishes like foil stamping, embossing and spot UV are added after printing and work with both methods.",
        "The simplest way to decide is to look at your order. Small quantity, several versions, a tight deadline or a design you are still testing: digital. Large quantity, one design, exact brand colour, and a product that will sit on shelves for months: offset. And whichever you choose, check the proof before you approve it, because a proof catches mistakes that no press can fix."
      ],
      "Digital printing suits short runs and several versions; offset suits large runs and exact Pantone colour. How to choose for your order.",
      "/photos/FC01-1.jpg"
    ],
    [
      "measure-for-a-box",
      "How to measure your product for a custom box",
      "Three numbers and a little room to spare.",
      [
        "Measure the product at its longest, widest and tallest points. Write the numbers in the same order every time: length, width, height. Length and width describe the opening of the box.",
        { img: "/photos/CB01-1.jpg", cap: "A corrugated mailer box. Measure the product itself — length, width and height — before the box is sized." },
        { h: "Measure in the right order" },
        "Use a ruler or a tape measure, and measure the product itself, not the retail pack it came in. For round items, measure the diameter and the height. For bottles and jars, measure the widest point, including the cap, and the height to the top of the closure. Note which way the product will sit in the box, because a bottle lying down needs a different box from one standing up.",
        "Write the numbers down in the same order every time: length, width, height. Length and width describe the opening of the box, and height is how deep the product sits. If you send measurements in a different order, the box can come out the wrong shape, so keep one order and use it on every product. If you are measuring in inches, keep the same unit all the way through, and tell your supplier which unit you used. Mixing inches and millimetres in one order is an easy way to get a box in the wrong size.",
        { h: "Add room for the product to slide in" },
        "Add a small allowance so the product slides in without force. How much depends on the material and style, so ask your packaging supplier what they recommend.",
        "Board thickness takes up space too. The inside of a box is always a few millimetres smaller than the outside, because the board itself has thickness, and folded flaps add layers at the corners. That is why the dieline is built from the inside dimensions of your product, not the outside of the box. A sample is the best way to check the fit before you order thousands.",
        "A snug fit looks good and protects the product, but too tight is a problem of its own. A box that is too small can crush a corner, tear at a fold, or make packing slow and frustrating. A box that is too large lets the product rattle and arrive scuffed, and wastes material and shipping space. Aim for a fit that lets the product slide in without force and stay still once it is in.",
        "Weight matters as much as size. A heavy product needs a stronger board and a base that will not split under it, while a light product can use a thinner board and a simpler structure. Weigh the product on a kitchen scale and write the weight down with the dimensions, because the weight decides the board grade, the wall strength and, in the end, the shipping cost. A box that is right for the weight arrives intact instead of arriving crushed, and a crushed box is a wasted box.",
        { h: "Measure with inserts and extras included" },
        "If the product ships with an insert, tissue or a second item, include that in the measurement. Packaging that is too tight is as much of a problem as one that is too loose.",
        "Tissue paper, dividers, a second item, a thank-you card or a care leaflet all take up space, and they change the shape of the packed product. Measure the full set together, as it will actually go into the box, not the product on its own. If the box has a window, check that the best part of the product shows through it once everything is inside.",
        "Think about how the customer opens the box as well. A tight lid, a sleeve that slides off, or a magnetic flap all need their own clearance. If the box will be opened and closed more than once, for example a gift box or a storage box, leave a little more room than you would for a box that is opened once and thrown away.",
        { h: "Check the proof before the full run" },
        "Check the digital proof before a full run. Compare the dimensions with your real product before you approve.",
        "On the proof, compare the dimensions with your real product, not with the numbers you guessed at the start. Check that the fold lines sit where the box should bend, that the window shows the right part of the product, and that there is space for a barcode and any required text. If the fit is critical, order a physical sample first and test it with your real product before the full run.",
        "At Boxenza, you send the measurements with your quote and we build the dieline to your size. We send a free 3D mockup and a digital proof, and production only starts after you approve it. If you are unsure about an allowance or a measurement, tell us what the product is and how it will be packed, and we will recommend a size."
      ],
      "How to measure your product for a custom box: length, width and height, the allowance to add, and what to check on the proof.",
      "/photos/CB01-1.jpg"
    ]    ,
    [
      "minimum-order-quantities-custom-packaging",
      "Minimum order quantities for custom packaging, explained",
      "Typical minimums by product, and what to ask before you order.",
      [
        "The minimum order quantity, often shortened to MOQ, is the smallest run a supplier will print for one design and one size. It is not one number for every product. A folding carton, a pizza box, a pouch and a roll of printed tape are made on different machines, so each one has its own typical minimum. This guide explains the usual figures, why they differ, and what to clarify before you ask for a quote.",
        { img: "/photos/CB02-1.jpg", cap: "A custom mailer box. The minimum depends on the product, the size and the print method, not on one fixed number." },
        { h: "Typical minimums by product" },
        "As a starting point, typical minimums at Boxenza are 500 rolls per design for custom printed packing tape, 500 boxes for pizza boxes, 2,500 boxes for food grade packaging, 1,000 bags for wide gusset bags and 5,000 pouches for stand up and kraft pouches. Folding cartons typically start at 1,000 boxes, corrugated shipping and mailer boxes at 500, rigid gift boxes at 500 and paper bags at 1,000. These are typical figures for one design and one size, and the full table is on our minimum order quantities page.",
        "Treat these numbers as a guide, not a wall. If you need a smaller quantity, say so in your quote request. Many categories can start from 250 pieces when a small brand asks, especially where digital printing removes the cost of plates. The right answer depends on your exact size, material and finish, which is why a quote for your real specification is worth more than any general table.",
        { h: "What is the minimum order for custom printed tape?" },
        "Custom printed packing tape typically starts at 500 rolls per design. Tape is printed and slit in long runs, and the design repeats along the roll, so a short run still carries the full setup of the print cylinder and the slitting. If you are testing a design, ask about a smaller first run in your quote request and tell us the roll width and length you need, because both change the price and the minimum that makes sense.",
        { h: "Why do food packaging and pouches start higher?" },
        "Food grade boxes typically start at 2,500 pieces because food safe board and coating are bought and handled as a separate material stream, and the run has to justify setting that stream up. Pouches typically start at 5,000 because the film is printed, laminated and converted into finished pouches in one continuous process, and the tooling for seals, zips and tear notches is set for your exact size. Wide gusset bags typically start at 1,000, and pizza boxes at 500, because both are simpler structures made from board that is already on the floor.",
        "Seasonal products need extra care. A soup brand ordering printed cartons for a winter range, for example, should clarify the minimum, the lead time and the reorder terms before the season starts, not during it. Ask whether a second run of the same design carries the same minimum, how long the price holds, and what happens if the range sells faster than expected and you need a top up run at short notice.",
        { h: "What decides the price per unit?" },
        "Quantity is only one part of the price. The size of the box decides how much board it uses. The material decides the board grade and whether a food safe coating is needed. Printing decides whether plates are made or the file goes straight to a digital press. Finishing, such as foil, embossing or soft touch lamination, adds steps after printing. The delivery country decides the shipping, duty and tax that are included in a landed price. That is why two quotes for the same quantity can be far apart, and why we ask for size, material, printing, finishing, quantity and delivery country before we quote.",
        "Larger quantities usually bring the unit price down, because setup costs are spread across more pieces. The saving flattens out as the run grows, so doubling the quantity rarely halves the unit price. For a first order, a sensible approach is to order enough to test the design in the real market, then move to a larger run once the artwork and size are proven. Storage is part of that decision too, because flat packed boxes still take up room.",
        { h: "How long does production and shipping take?" },
        "Production and shipping together usually take 10 to 14 business days for many custom packaging orders, counted from the day you approve the digital proof. Larger orders, complex structures and special finishes take longer, and busy seasons stretch lead times, so order early for launches and holidays. Your quote states the estimate for your order, and production only starts after you approve the free 3D mockup and digital proof, so quick approval is the easiest way to save time.",
        { h: "What should you clarify before you order?" },
        "Before you commit, clarify five things. First, the exact size, measured from the product itself in length, width and height. Second, the quantity for one design and one size, and whether versions such as flavours split that quantity. Third, the material and finish, including any food contact needs. Fourth, the lead time and what date the packaging must arrive by. Fifth, the terms, including how long the quote is valid, the payment split and what happens if boxes arrive damaged. At Boxenza, quotes are valid for 30 days, payment is 50 percent in advance and 50 percent after production and before shipping, and every order starts with a free 3D mockup.",
        { h: "Frequently asked questions" },
        { h: "Can I order fewer than the typical minimum?" },
        "Often, yes. Tell us the quantity you actually need in your quote request. Many categories can start from 250 pieces, and digital printing can allow lower minimums on some products. The answer depends on the product, size and finish, so we confirm it in your quote rather than promising one figure for everything.",
        { h: "Does the minimum apply per design or per order?" },
        "Per design and per size. If you order three flavours of one carton in the same size, each flavour is its own design on press, even though the structure is identical. Tell us how the quantity splits across designs so the quote reflects the real setup work.",
        { h: "What do you need from me for a quote in 24 hours?" },
        "Send the box type, the size, the quantity, your printing details and the delivery country, with your logo or artwork if you have it. We reply with a landed price and a free 3D mockup, usually within one business day, so you can see the finished pack before anything is printed.",
        { links: [["Minimum order quantities table", "/minimum-order-quantities/"], ["Custom printed packing tape", "/packing-tape/"], ["Folding cartons for food and retail", "/folding-cartons/"], ["Stand up and kraft pouches", "/pouches/"], ["Production times", "/production-times/"], ["Request a quote", "/quote/"]] }
      ],
      "Typical minimum order quantities for custom packaging by product, including tape, pizza boxes, food packaging and pouches, plus lead times and what to clarify before ordering.",
      "/photos/CB02-1.jpg"
    ],
    [
      "how-to-choose-flexible-pouch-packaging",
      "How to choose flexible pouch packaging for your product",
      "Stand up, flat bottom, gusset or spouted. The right pouch depends on your product, not on looks alone.",
      [
        "Flexible pouches are one of the most practical packs a small brand can choose. They are light, they ship flat before filling, they protect food and dry goods well, and they give you a large printable surface for your design. The hard part is choosing the right style, because a pouch that suits coffee beans will not suit a sauce, and a pouch that suits a single serving will not suit a family size refill. This guide walks through the main styles, the features that matter, and what to tell your supplier so the quote you get back is for the pouch you actually need.",
        { img: "/photos/PO01-1.jpg", cap: "A stand up pouch. The base opens out so the pouch stands on the shelf on its own, with room for a zip seal above the product." },
        { h: "Start with the product, not the pouch" },
        "Before you look at styles, write down four things about your product. First, what form is it: powder, granules, beans, pieces, liquid or paste. Second, how much goes in one pack, by weight and by volume, because a light product like dried herbs needs far more space than the same weight of sugar. Third, what the product needs protection from: air, moisture, light or crushing. Fourth, how the customer will use it: opened once, or opened and resealed many times over weeks. Those four answers narrow the choice quickly, and they are exactly what a good supplier will ask before quoting.",
        "Shelf life sits behind all of this. Coffee, nuts, snacks and pet treats go stale when air reaches them, so they need a barrier film and a good seal. Dry goods like rice, lentils and pasta mainly need strength and a clean seal. Liquids need a structure that will not leak at the seams. If you are not sure how much barrier your product needs, say so in your quote request and describe the product honestly. Guessing here is how brands end up with beautiful pouches and stale product.",
        { h: "The main pouch styles, and when each one wins" },
        "A stand up pouch is the default choice for most dry products. The bottom gusset opens out to form a base, so the pouch stands upright on a shelf or in a cupboard, and the front panel is a clean billboard for your design. It suits coffee, snacks, nuts, dried fruit, pet treats and bath salts. A flat bottom pouch, sometimes called a box bottom pouch, goes one step further. Its flat base and side panels give it a boxy, premium shape with five printable faces, which is why coffee roasters and premium snack brands like it. It also uses the shelf space efficiently, because the packs sit side by side like small boxes.",
        "Flat pouches and sachets are the simple option. They lie flat, they cost less to make, and they suit single servings, samples, spice mixes, seeds and anything sold in a counter display or slipped into a larger box. Gusset bags expand at the sides to hold more volume, which suits larger quantities of coffee, tea and dry goods where standing upright matters less than capacity. Spouted pouches carry liquids, sauces, purees and refill products, with a fitted spout and cap so the customer can pour and reseal without mess. Tin tie bags fold down at the top and close with a metal tie, a classic look for coffee and baked goods sold fresh.",
        { h: "Features that earn their keep" },
        "A zip seal is the feature customers notice most. If the product will be opened more than once, a resealable zip keeps it fresh and stops the pack being folded over and clipped. A tear notch makes the first opening clean without scissors. A one way degassing valve matters for freshly roasted coffee, because the beans release gas after roasting and the valve lets that gas out without letting air in. A clear window shows the product itself, which helps when the contents look good, though it also lets light reach the product, so it is not right for everything. Rounded corners, a hang hole for peg displays and a matte or gloss finish are smaller choices that change how the pack feels in the hand and looks on the shelf.",
        "Material is the other half of the decision. Laminated film gives the strongest barrier and the sharpest print, and it suits products that need a long shelf life. Kraft paper pouches give a natural look with a food safe inner lining, popular with coffee, tea and organic brands. If sustainability is part of your brand, ask about recycled content and compostable film options, and ask plainly what each option can and cannot do for shelf life, because the honest answer depends on your product and how it will be stored.",
        { h: "Size, quantity and minimums" },
        "Pouch size is quoted as width, height and gusset depth, and the right size depends on the filled volume, not just the weight. Leave headspace above the product for the seal and the zip, because a pouch filled right to the top cannot be sealed cleanly and looks swollen on the shelf. If you already have a pack that works, measure it flat and send those numbers. If you do not, send the product weight, a photo of the product and the quantity per pack, and your supplier can recommend a size. A sample filled with your real product is the surest check before a full run.",
        "Typical minimums for stand up and kraft pouches start at 5,000 pouches per size and design, because the film is printed, laminated and converted into finished pouches in one continuous process, and the tooling for seals, zips and tear notches is set for your exact size. Wide gusset bags typically start lower, at 1,000 bags. If you need less than the typical minimum, say the quantity you actually need in your quote request. Many packaging categories can start from 250 pieces when a small brand asks, and your supplier will confirm what is possible for your exact size and material rather than promising one figure for everything.",
        { h: "What to send for an accurate quote" },
        "A useful quote request for pouches covers six things. The style you have in mind, or the product details if you want a recommendation. The size, or the weight and volume per pack. The quantity for one design, and how it splits if you have several flavours. The material and finish, including any food contact needs. The features, such as a zip, valve, window or spout. And the delivery country, so shipping, duty and tax can be included in one landed price. With those details, a quote in 24 hours is realistic, and the free 3D mockup will show your design on the real pouch shape before anything is printed.",
        "At Boxenza, flexible pouches are made to your size and printed in full colour, from stand up and flat bottom pouches to gusset bags, spouted pouches and tin tie bags. Production only starts after you approve the digital proof, and we send photos of your finished order before it ships. If you are choosing between two styles, tell us the product and how it will be sold, and we will recommend the pouch that fits it best.",
        { h: "Frequently asked questions" },
        { h: "Which pouch is best for coffee?" },
        "Flat bottom and stand up pouches are the usual choices for coffee, with a one way degassing valve if the beans are freshly roasted and a zip seal so the customer can reseal the pack. Kraft gives a natural look, while laminated film gives the strongest barrier for a longer shelf life.",
        { h: "What is the minimum order for custom pouches?" },
        "Stand up and kraft pouches typically start at 5,000 pouches per size and design, and wide gusset bags typically start at 1,000. If you need a smaller quantity, state it in your quote request and we will confirm what is possible for your specification.",
        { h: "Can I see my pouch design before printing?" },
        "Yes. We send a free 3D mockup and a digital proof with your quote, and production starts only after you approve it. Check the proof for spelling, barcode placement and any legal text your market requires.",
        { links: [["Custom printed flexible pouches", "/pouches/"], ["Coffee packaging", "/industries/coffee/"], ["Food packaging", "/industries/food/"], ["Minimum order quantities guide", "/blog/minimum-order-quantities-custom-packaging/"], ["Minimum order quantities table", "/minimum-order-quantities/"], ["Request a quote", "/quote/"]] }
      ],
      "How to choose flexible pouch packaging: stand up, flat bottom, gusset, spouted and tin tie styles, barrier and material choices, typical minimums, and what to send for an accurate quote.",
      "/photos/PO01-1.jpg"
    ],
    [
      "how-to-choose-custom-boxes",
      "How to choose custom boxes for your product",
      "Folding carton, corrugated mailer or rigid box. Start with how the product is sold and shipped, then pick the structure.",
      [
        "Choose a custom box by the job it has to do. If the product sits on a shelf, a printed folding carton usually wins. If it travels through the post, a corrugated mailer or shipping box protects it better. If the box itself is part of the gift, a rigid box gives that premium feel. This guide compares the three main box families, the size, material and print choices behind them, and what to send so your quote is for the right box first time.",
        { img: "/photos/FC01-hero.jpg", cap: "A custom printed folding carton. Retail cartons are made from paperboard, printed in full colour and shipped flat, ready to fold and fill." },
        { h: "Start with how the product is sold" },
        "Before you look at styles, answer three questions. First, where does the customer meet the product: on a shelf, in an online order, or as a gift. Second, how much protection does it need on the way: a light retail carton only has to look good and hold its shape, while a shipped product has to survive drops, stacking and rain on a doorstep. Third, how many versions will you run: one design, or several flavours, sizes or seasonal artworks. Those answers point to a box family before you spend anything on design.",
        "Weight matters as much as size. A heavy jar in a thin retail carton will split the base, and a light product in a heavy shipping box wastes material and postage. Weigh the product, note whether it is fragile, and think about whether it needs an insert to stop it moving. A box that fits the product, the channel and the weight is cheaper in the end than a box that only looks right in a photo.",
        { h: "Folding cartons for retail shelves" },
        "Folding cartons are the classic retail box, made from paperboard in the 300 to 400 gsm range, printed in full colour or Pantone, and shipped flat so they take little storage space. Tuck end cartons suit most shelf products, from cosmetics and candles to tea and supplements. Sleeves slide over a tray or the product itself for a clean, minimal look. Display cartons open into a counter tray, so the same box ships the product and sells it. Window cartons show the product through a cut out, which helps when the contents look good and do not need protection from light.",
        "Choose a folding carton when the product is sold in person, handed over at a market or placed inside another shipping box for delivery. It gives you the largest printable surface for your branding at the lowest material cost, and finishes such as foil, embossing and soft touch lamination sit well on paperboard. It is not the right choice as the only protection for a fragile product sent through a parcel network. For that, put the carton inside a corrugated mailer, or choose a corrugated box as the outer pack.",
        { h: "Corrugated mailer and shipping boxes" },
        "Corrugated board has a fluted layer between two flat sheets, and that fluting is what absorbs knocks. E flute is thin and smooth, so it prints well and suits retail ready mailer boxes that customers open at home. B and C flute are thicker and stronger, so they suit shipping boxes that carry weight and stack in a warehouse. Single wall board is enough for most parcels. Double wall board is for heavy or fragile loads where a crushed corner would mean a damaged product and a refund.",
        "Mailer boxes fold together without tape and open like a gift, which is why subscription brands and online shops like them. They can be printed inside and outside, so the branding moment happens when the lid lifts. Regular slotted shipping boxes are the workhorse for bulk and wholesale orders, where protection and stack strength matter more than presentation. If your product ships, decide first whether the customer opens the shipping box themselves. If they do, a printed mailer earns its keep. If a warehouse or retailer opens it, a plain strong shipper with printed tape may be all you need.",
        { h: "Rigid boxes for premium and gift products" },
        "Rigid boxes are built from thick greyboard, typically 1.5 to 3 mm, wrapped in printed or textured paper. They do not fold flat, so they cost more to store and ship, but they feel substantial in the hand and they keep their shape for years. That is why they suit jewellery, premium cosmetics, candles, electronics and corporate gifts, where the box is kept rather than thrown away. Magnetic closures, ribbon pulls and fitted inserts complete the presentation.",
        "Choose rigid when the unboxing is part of the price the customer pays, or when the product will be stored in the box. Choose a folding carton with a premium finish when you want a similar shelf look at a lower cost and with flat storage. Many brands start with a folding carton, prove the product sells, and move the best seller into a rigid box later. The artwork and size work carries over, so starting simpler does not waste the design.",
        { h: "Size, inserts and the fit test" },
        "Measure the product at its longest, widest and tallest points, and write the numbers as length, width and height, in that order, every time. Include anything that travels inside the box, such as tissue, a card, a charger or a second item. Leave a small allowance so the product slides in without force, and remember that board thickness makes the inside of the box smaller than the outside. Our measuring guide walks through this step by step.",
        "An insert is worth adding when the product is fragile, when several items must arrive in place, or when presentation matters. Cardboard and corrugated inserts are die cut to your product and are usually ordered with the box they fit. Foam and moulded pulp hold heavier or more delicate items. A snug insert also makes the box feel intentional, because nothing rattles. If the fit is critical, check a physical sample with your real product before the full run. It is the cheapest way to catch a size mistake.",
        { h: "Print method, finishes and artwork" },
        "Digital printing needs no plates, so it suits short runs, several versions of one design and quick launches. Offset printing uses a plate per colour, so setup costs more, but the unit price falls as quantity grows and exact Pantone brand colours stay consistent across runs. A common path is digital for the first run while you test the design, then offset for reorders once the artwork is settled. Finishes are added after printing either way. Foil and embossing catch light and touch, spot UV adds shine to chosen areas, and soft touch lamination gives a matte, velvet feel.",
        "Artwork is placed on a dieline, the flat template of your exact box size, so panels, folds and glue flaps line up once the box is folded. Keep logos and text inside the safe area, away from cut lines and folds, and let background colour run past the edge as bleed. We build the dieline from your dimensions, place your artwork on it and send a free 3D mockup and digital proof. Production starts only after you approve the proof, so check spelling, barcode placement and any legal text your market requires at that stage.",
        { h: "Typical minimums and what to send for a quote" },
        "Typical minimums differ by box family because the machines and materials differ. Folding cartons typically start at 1,000 boxes per design and size, and digital printing can allow lower minimums. Corrugated shipping and mailer boxes typically start at 500, and rigid gift boxes at 500. Food grade boxes typically start higher, at 2,500, because food safe board and coating are handled as a separate material stream. If you need less than the typical minimum, say the quantity you actually need in your quote request. Many categories can start from 250 pieces when a small brand asks, and we confirm what is possible for your exact size, material and finish rather than promising one figure for everything.",
        "A useful quote request covers six things. The box family or style you have in mind, or the product details if you want a recommendation. The size, measured from the product, or the product weight and a photo if you are unsure. The quantity for one design, and how it splits across flavours or versions. The material and finish, including any food contact needs. Whether an insert is needed. And the delivery country, so shipping, duty and tax can be included in one landed price. With those details, a quote in 24 hours is realistic, and the free 3D mockup shows your design on the real box shape before anything is printed.",
        "At Boxenza, custom boxes are made to your size and printed with your design, from folding cartons and corrugated mailers to rigid gift boxes and inserts. If you are choosing between two families, tell us the product, how it will be sold and how it will travel, and we will recommend the box that fits it best.",
        { h: "Frequently asked questions" },
        { h: "What is the difference between a folding carton and a corrugated box?" },
        "A folding carton is thin paperboard that folds flat and suits retail shelves. A corrugated box has a fluted layer inside the board, so it is thicker, stronger and better at protecting products in shipping. Many brands use both, a printed carton inside a corrugated mailer.",
        { h: "What is the minimum order for custom boxes?" },
        "Folding cartons typically start at 1,000 boxes, corrugated mailer and shipping boxes at 500, and rigid boxes at 500, per design and size. If you need a smaller quantity, state it in your quote request. Many categories can start from 250 pieces, and we confirm the answer for your specification.",
        { h: "Can I see my box design before printing?" },
        "Yes. We send a free 3D mockup and a digital proof with your quote, and production starts only after you approve it. Check the proof for spelling, dimensions, barcode placement and any legal text your market requires.",
        { links: [["Custom printed folding cartons", "/folding-cartons/"], ["Corrugated mailer and shipping boxes", "/corrugated-boxes/"], ["Rigid gift boxes", "/rigid-boxes/"], ["Box inserts", "/box-inserts/"], ["How to measure your product for a custom box", "/blog/measure-for-a-box/"], ["Minimum order quantities guide", "/blog/minimum-order-quantities-custom-packaging/"], ["Request a quote", "/quote/"]] }
      ],
      "How to choose custom boxes: folding cartons for retail, corrugated mailer and shipping boxes for delivery, and rigid boxes for premium gifts, with size, insert, print and typical minimum guidance.",
      "/photos/FC01-hero.jpg"
    ]
  ];
  var LEGAL = {
    "privacy": [
      "Privacy policy",
      [
        "What we collect",
        "When you request a quote, we collect your name, email address, phone or WhatsApp number, company name, country and the details of your packaging project, including any artwork files you upload. We also keep the emails and messages you send us about your order."
      ],
      [
        "How we use it",
        "We use your information only to prepare your quote, confirm your order, produce and deliver your packaging, and reply to your questions. We never sell your information. We share it only where needed to fulfil your order, for example with the payment provider you pay through or the courier delivering your boxes."
      ],
      [
        "Your choices",
        "You can ask us at any time to see, correct or delete the information we hold about you. Email sales@boxenza.com and we will action your request. We keep quote and order records only as long as needed for the order, for accounting and for legal reasons."
      ]
    ],
    "terms": [
      "Terms & conditions",
      [
        "Quotes and orders",
        "Request a quote and we will reply within one business day with your landed price, a free 3D mockup and the lead time. Quotes are valid for 30 days. Your order is confirmed once you approve the artwork proof and pay the 50% advance. The minimum order is 250 pieces."
      ],
      [
        "Payment",
        "We accept payment by Payoneer and by bank transfer. You pay 50% in advance before production starts and the remaining 50% after production is complete and before we ship your order. For large orders split into batches, each batch is paid for in the same way before it ships. Your quoted price is the full landed price, including production, shipping, duties and taxes, unless your quote says otherwise."
      ],
      [
        "Returns and claims",
        "Because every order is custom-made to your specifications, we do not accept returns or give refunds once your order is printed, unless the product is defective. If your boxes arrive damaged or with a manufacturing defect, email sales@boxenza.com within 5 business days of delivery with your order number, a description of the problem and clear photos. We will review it and arrange a reprint, replacement, refund or credit. A product is defective when it has a structural or printing error from manufacturing. Small colour differences, and differences in size or specification within 2.5%, are normal in printing and are not defects. Errors that were visible in the artwork proof you approved are not manufacturing defects, and any reprint for those is charged as a new order."
      ]
    ],
    "shipping": [
      "Shipping policy",
      [
        "Where we ship",
        "We deliver worldwide, door to door, to the address you give us with your order."
      ],
      [
        "Carriers and timing",
        "Your quote confirms the delivery time and the carrier for your order. Production starts only after your artwork proof is approved and your advance is received, so the delivery date in your quote counts from those two steps. Delivery times are estimates; delays outside our control, such as customs holds or courier disruption, do not change your order."
      ],
      [
        "Duties and taxes",
        "Your quoted price is the full landed price, so import duties and taxes are included unless your quote says otherwise. You will not receive a separate customs bill for the items in your quote."
      ]
    ]
  };
  var ADDS = {
    "folding-cartons": [
      "Insert",
      "Plastic Hang Tab",
      "Adhesive Strip"
    ],
    "corrugated-boxes": [
      "Insert",
      "Tape Strip",
      "Hang Tab"
    ],
    "rigid-boxes": [
      "Ribbon",
      "Magnet Closure",
      "Insert"
    ],
    "box-inserts": [],
    "paper-bags": [
      "Ribbon Handle",
      "Rope Handle",
      "Hang Tag"
    ],
    "mailer-bags": [
      "Tear Strip",
      "Extra Seal",
      "Hang Hole"
    ],
    "pouches": [
      "Zip-lock",
      "Tear Notch",
      "Valve"
    ],
    "display-boxes": [
      "Header Card",
      "Shelf Divider",
      "Hang Hole"
    ],
    "labels-stickers": [
      "Sheet Backing",
      "Perforation"
    ],
    "reusable-bags": [
      "Inside Pocket",
      "Zip Closure",
      "Inner Lining"
    ],
    "corporate-packaging": ["Ribbon","Custom Insert","Thank-You Card"],
    "eco-packaging": [
      "Seed Paper Tag",
      "Compostable Window",
      "Recycled Ribbon"
    ],
    "cup-sleeves": [
      "Tear-off Coupon",
      "Window Cut-out",
      "Pre-glued"
    ],
    "packing-tape": [
      "Custom Core",
      "Tamper Pattern",
      "Individual Wrap"
    ],
    "tissue-paper": [
      "Sticker Seal",
      "Gift Pack",
      "Pre-folded Sheets"
    ],
    "card-inserts": [
      "Envelope",
      "Rounded Corners",
      "Foil Edge"
    ]
  };
  var EXTRA_OPTS = ["Foil Stamping","Embossing","Debossing","Window Patching"];
  var BY = {}; CATS.forEach(function (c) { BY[c.s] = c; });
module.exports = { CATS: CATS, BY: BY, IND: IND, SVC: SVC, OPTS: OPTS, MOQROWS: MOQROWS, PTROWS: PTROWS, BLOG: BLOG, LEGAL: LEGAL, ADDS: ADDS, EXTRA_OPTS: EXTRA_OPTS };
