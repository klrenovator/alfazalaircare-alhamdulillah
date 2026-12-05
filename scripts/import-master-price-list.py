"""Transcribe the owner master price list (Google Sheet) into lib/pricing/price-list.json.

Run: python3 scripts/import-master-price-list.py
Source of truth: spreadsheet 1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo, tab "Price List".
Rows flagged with a red cross in column H are recorded with approved=False and are
never rendered on any public surface.
"""
import json, re
from pathlib import Path

NS="Normal Servicing"; CW="Chemical Wash"; CO="Chemical Overhaul"; NI="New Installation"
DS="Dismantling"; RI="Reinstallation"; RL="Relocation"; GT="Gas & Troubleshooting"
PR="Parts & Repairs"; PCB="PCB"; CP="Compressor"; EM="Extra Materials"; AC="Additional Charges"
MC="Maintenance Contracts"
W="Wall Mounted | %s"; C="Ceiling Cassette | %s"; F="Floor Standing | %s"; WI="Window Unit | %s"
rows=[]
def r(cat,svc,spec,pfrom,pto,ptype,unit,red=False):
    rows.append(dict(category=cat,service=svc,specification=spec,priceFrom=pfrom,priceTo=pto,
                     priceType=ptype,unit=unit,approved=(not red)))

for spec,p,red in [("1.0\u20131.5 HP",120,0),("2.0\u20132.5 HP",140,0),("3.0\u20133.5 HP",170,0),("4.0\u20135.0 HP",220,1),("5.5-6.0 HP",280,1)]:
    r(NS,"Normal aircond servicing",W%spec,p,"","Fixed","per unit",red)
for spec,p in [("1.0\u20131.5 HP",160),("2.0\u20132.5 HP",200),("3.0\u20133.5 HP",230),("4.0\u20136.0 HP",290)]:
    r(NS,"Normal aircond servicing",C%spec,p,"","Fixed","per unit")
for spec,p,red in [("1.0\u20131.5 HP",160,0),("2.0\u20132.5 HP",210,0),("3.0\u20133.5 HP",250,0),("4.0\u20135.0 HP",329,1),("5.5-6.0 HP",399,1)]:
    r(CW,"Chemical wash",W%spec,p,"","Fixed","per unit",red)
for spec,p in [("1.0\u20131.5 HP",190),("2.0\u20132.5 HP",230),("3.0\u20133.5HP",270),("4.0\u20136.0 HP",320)]:
    r(CW,"Chemical wash",C%spec,p,"","Fixed","per unit")
for spec,p,red in [("1.0\u20131.5 HP",640,0),("2.0\u20132.5 HP",780,0),("3.0\u20133.5 HP",890,0),("4.0\u20135.0 HP",650,1)]:
    r(CO,"Chemical overhaul",W%spec,p,"","Fixed","per unit",red)
for spec,p in [("1.0\u20131.5 HP",780),("2.0\u20132.5 HP",960),("3.0\u20133.5 HP",1070),("4.0\u20136.0 HP",1250)]:
    r(CO,"Chemical overhaul",C%spec,p,"","Fixed","per unit")
for spec,p in [("1.0 -1.5 HP ",360),("2.0-2.5 HP",420),("3.0-3.5 HP",460)]:
    r(NI,"Standard installation",W%spec,p,"","Fixed","per unit")
for spec,p in [("2.5 HP",309),("3.0 HP",359),("3.5 HP",399),("4.0-4.5 HP",449),("5.0-5.5 HP",529),("6.0 HP",629)]:
    r(NI,"Standard installation",W%spec,p,"","Fixed","per unit",True)
for spec,p in [("1.0\u20131.5 HP",390),("2.0\u20132.5 HP",450),("3.0\u20133.5 HP",520),("4.0\u20135.0 HP",580),("5.5-6.0 HP",650)]:
    r(NI,"Standard installation",C%spec,p,"","Fixed","per unit")
for spec,p,red in [("1.0\u20131.5 HP",120,0),("2.0\u20132.5 HP",150,0),("3.0\u20133.5 HP",180,0),("4.0\u20135.0 HP",230,1)]:
    r(DS,"Dismantling",W%spec,p,"","Fixed","per unit",red)
for spec,p in [("1.0\u20131.5 HP",299),("2.0\u20132.5 HP",349),("3.0\u20133.5 HP",399),("4.0\u20135.0 HP",499)]:
    r(RI,"Reinstallation",W%spec,p,"","Fixed","per unit",True)
for spec in ["1.0\u20131.5 HP","2.0\u20132.5 HP","3.0\u20133.5 HP","4.0\u20135.0 HP"]:
    r(RL,"Relocation",W%spec,0,"","need to change","per unit")
r(NS,"Normal servicing",F%"3.0\u20135.0 HP",350,"","Fixed","per unit")
r(NS,"Normal servicing",WI%"1.0\u20132.0 HP",130,"","Fixed","per unit",True)
r(CW,"Chemical wash",F%"3.0\u20135.0 HP",400,"","Fixed","per unit")
r(CW,"Chemical wash",WI%"1.0\u20132.0 HP",169,"","Fixed","per unit",True)
r(NI,"Standard installation",WI%"1.0\u20131.5 HP",229,"","Fixed","per unit",True)
r(NI,"Standard installation",WI%"2.0\u20132.5 HP",299,"","Fixed","per unit",True)
r(DS,"Dismantling",C%"1.0\u20132.5 HP",200,"","Fixed","per unit")
r(DS,"Dismantling",C%"3.0\u20134.5 HP",280,"","Fixed","per unit")
r(DS,"Dismantling",C%"5.0\u20136.0 HP",350,"","Fixed","per unit")
r(DS,"Dismantling",WI%"1.0\u20132.0 HP",120,"","Fixed","per unit",True)
r(RI,"Reinstallation",C%"1.0\u20132.5 HP",399,"","Fixed","per unit",True)
r(RI,"Reinstallation",C%"3.0\u20134.5 HP",499,"","Fixed","per unit",True)
r(RI,"Reinstallation",C%"5.0\u20136.0 HP",650,"","Fixed","per unit",True)
for spec in ["1.0\u20132.5 HP","3.0\u20134.5 HP","5.0\u20136.0 HP"]:
    r(RL,"Relocation",C%spec,0,"","need to change","per unit")
r(GT,"R22 gas top-up","R22",2.5,"","From","per PSI")
r(GT,"R32 gas top-up","R32",3,"","From","per PSI")
r(GT,"R410A gas top-up","R410A",3,"","From","per PSI")
for g,p in [("R22",250),("R32",280),("R410A",300)]:
    r(GT,g+" full gas refill",g,p,"","From","per job",True)
r(GT,"Refrigerant leak detection","",120,"","Fixed","per job")
r(GT,"Minor copper leak repair","",180,"","From","per job")
r(GT,"Major refrigerant leak repair","",300,"","From","per job")
r(GT,"Basic troubleshooting","",120,"","Fixed","per job")
r(GT,"Advanced electrical diagnosis","",150,"","Fixed","per job")
r(GT,"Inverter system diagnosis","",180,"","Fixed","per job")
r(GT,"Water leakage diagnosis","",120,"","Fixed","per job")
r(GT,"No cooling diagnosis","",120,"","Fixed","per job")
r(GT,"PCB fault diagnosis","",150,"","Fixed","per job")
r(GT,"Compressor diagnosis","",150,"","Fixed","per job",True)
r(GT,"Compressor electrical testing","",180,"","Fixed","per job",True)
for svc,a,b,red in [("Capacitor replacement",180,230,0),("Relay replacement",150,200,0),("Contactor replacement",180,250,0),
                  ("Thermistor / temperature sensor",150,200,0),("Flap / swing motor",150,250,0),("Indoor fan motor",550,1050,0),
                  ("Outdoor fan motor",550,1050,0),("Blower motor",350,500,0),("Fan blade replacement",150,350,0),
                  ("Drain pump replacement",350,550,0),("Drain pump cleaning",150,220,1),("Drain blockage clearing",80,150,1),
                  ("Float switch replacement",150,250,1),("Wiring repair",120,250,1),("MCB replacement",150,250,1),
                  ("Isolator replacement",150,280,0)]:
    r(PR,svc,"",a,b,"Range","per job",red)
for svc,a,b in [("PCB minor repair",250,450),("PCB major repair",450,650),("Universal PCB replacement",350,550),
                ("Original OEM PCB replacement",550,1000),("Inverter PCB replacement",650,1500)]:
    r(PCB,svc,"",a,b,"Range","per job")
r(CP,"Compressor repair","",450,800,"Range","per job")
for hp,a,b in [("1.0\u20131.5 HP",900,1300),("2.0\u20132.5 HP",1200,1700),("3.0\u20133.5 HP",1500,2200),("4.0\u20135.0 HP",2000,3000)]:
    r(CP,"Compressor replacement "+hp,"",a,b,"Range","per job",True)
for spec,p in [("1.0\u20131.5 HP",23),("2.0\u20132.5 HP",27),("3.0\u20133.5 HP",32),("4.0\u20135.0 HP",35),("5.5-6.0 HP",35)]:
    r(EM,"Copper pipe",spec,p,"","Fixed","per ft")
for svc,p,unit,red in [("Extra insulation",9,"per ft",0),("Extra electrical wire",12,"per ft",0),("Extra drain pipe",7,"per ft",0),
        ("Small PVC casing",7,"per ft",0),("Large PVC casing",12,"per ft",1),("Metal trunking",18,"per ft",0),
        ("Copper pipe casing",15,"per ft",0),("Standard outdoor bracket",50,"per set",0),("Heavy-duty outdoor bracket",85,"per set",0),
        ("Wall mounting bracket",50,"per set",0),("Additional plug point",150,"per point",0)]:
    r(EM,svc,"Standard",p,"","Fixed",unit,red)
r(EM,"New dedicated power point","Standard",220,"","From","per point",True)
r(EM,"Drain pump installation","Standard",400,"","From","per job")
r(EM,"Cable tray","Depending on size",80,150,"Range","per job",True)
r(EM,"Condensate drain insulation","Standard",8,"","Fixed","per ft",True)
r(EM,"Wall drilling","Standard",80,120,"Range","per job",True)
r(EM,"Wall hacking / concealment","Standard",30,"","Fixed","per ft")
for svc,p,ptype,unit in [("Standard inspection visit",100,"Fixed","per visit"),("Emergency same-day surcharge",80,"Fixed","per booking"),
    ("After-hours surcharge",100,"Fixed","per booking"),("Public holiday surcharge",100,"Fixed","per booking"),
    ("Difficult outdoor access",150,"From","per job"),("High-rise difficult access",80,"From","per job"),
    ("Old unit disposal",100,"From","per unit"),("Additional technician",100,"From","per job")]:
    r(AC,svc,"",p,"",ptype,unit,True)
for svc,spec,p in [("Home Basic","2 units / year",399),("Home Standard","3 units / year",599),("Home Premium","5 units / year",999),
                   ("Home Plus","8 units / year",1499),("Office Basic","5 units / year",1299),("Office Standard","10 units / year",2199),
                   ("Commercial Premium","20 units / year",3999)]:
    r(MC,svc,spec,p,"","Annual Package","per year")

UNIT_MAP={"Wall Mounted":"wall","Ceiling Cassette":"cassette","Floor Standing":"floor","Window Unit":"window"}
def normalise_hp(s):
    s=s.replace("\u2013","-").replace(" ","")
    s=re.sub(r"HP$","",s,flags=re.I)
    s=re.sub(r"-+","-",s)
    return re.sub(r"(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)",lambda m:m.group(1)+"\u2013"+m.group(2),s) or None
def parse_spec(spec):
    spec=(spec or "").strip()
    if not spec: return None,None
    if "|" in spec:
        left,right=[p.strip() for p in spec.split("|",1)]
        return UNIT_MAP.get(left),normalise_hp(right)
    return None,normalise_hp(spec)
for row in rows:
    unit,hp=parse_spec(row["specification"])
    row["unitType"]=unit; row["hp"]=hp

cats=[]
for row in rows:
    if row["category"] not in cats: cats.append(row["category"])
doc={"meta":{"title":"Alfazal_Air_Care_Simple_Price_List",
  "spreadsheetId":"1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo","sheet":"Price List",
  "retrieved":"2026-11-30","currency":"RM","coverage":"Kuala Lumpur + Selangor + Putrajaya",
  "rule":"Rows carrying a red cross in the owner sheet are NOT approved for public display. They are stored with approved=false and excluded from every public surface."},
  "categories":cats,"rows":rows}
out=Path("lib/pricing/price-list.json")
out.write_text(json.dumps(doc,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
print("rows:",len(rows),"approved:",sum(1 for x in rows if x['approved']),"red:",sum(1 for x in rows if not x['approved']))
print("categories:",cats)
for c in cats:
    rs=[x for x in rows if x["category"]==c]
    print(f"  {c}: {len(rs)} rows, {sum(1 for x in rs if not x['approved'])} red")
