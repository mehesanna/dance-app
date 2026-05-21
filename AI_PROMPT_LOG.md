# AI Prompt Log - Dance Booking App

Az alkalmazás fejlesztése során AI-asszisztált fejlesztést alkalmaztam.

# 1. Prompt - Design (színek, kinézet)

## Prompt

"Adj meg színeket, amikkel jól nézne ki egy táncóra foglaló applikáció!"

## AI válasz

Az AI modern kinézetű, igényes külsőt ajánlott.

# 2. Prompt - Navigation Expo Routerrel

## Prompt

"Az index.tsx és login.tsx között hogy léphetek Expo Routerrel?"

## AI válasz

Az AI javasolta a useRouter hook és a router.push('/auth/login') használatát.

# 3. Prompt - Role rendszer

## Prompt

"Segíts az admin és user jogosultságok kialakításában!"

## AI válasz

Az AI Context API alapú role rendszert javasolt AsyncStorage használatával.

A megoldást elfogadtam, majd továbbfejlesztettem:
admin jogosultságok, user booking funkciók

# 5. Prompt - CRUD funkciók

## Prompt

"A create, edit, delete kialakításában segíts!"

## AI válasz

Az AI generált create és edit screeneket Context API alapú állapotkezeléssel.
A generált kódot saját igényeim szerint módosítottam és accessibility támogatással egészítettem ki. A create-nél a location nem működött megfelelően, így azt módosítanom kellett.

# 6. Prompt – Tesztelés

## Prompt

"Segíts Jest tesztelésben."

## AI válasz

Az AI javasolta:
jest-expo, 
@testing-library/react-native,
unit és integration tesztek használata

# Összegzés

Az AI jelentősen gyorsította a fejlesztési folyamatot. A generált kódokat minden esetben ellenőriztem és szükség esetén módosítottam a projekt követelményeinek megfelelően.