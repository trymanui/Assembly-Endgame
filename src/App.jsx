import React from "react";
import clsx from "clsx";
import { languages } from "./components/language";
import { getFarewellText , getRandomWord} from "./components/utils";
import ReactConfetti from "react-confetti"

export default function App(){



const [currentWord,setCurrentWord]=React.useState(()=>getRandomWord())
const alphabet="abcdefghijklmnopqrstuvwxyz"
const [guessLetter,setGuessLetter]=React.useState([])

//derivedvalues
const wrongGuessCount=guessLetter.filter(letter=>!currentWord.includes(letter)).length
const isGameWon=currentWord.split('').every(letter=> guessLetter.includes(letter))
const isGameLost=wrongGuessCount>=languages.length-1
const isGameOver=isGameLost||isGameWon
const lastGussedLetter=guessLetter[guessLetter.length-1]
const isLastGussedIncorrect=!currentWord.includes(lastGussedLetter)




const languagesElements=languages.map((live,index)=>{
  const isLanguageLost=index < wrongGuessCount
  const Styles={
    backgroundColor:live.backgroundColor,
    color:live.color
  }
const className=clsx("chip", isLanguageLost && "lost")
  return (
  <span className={className} style={Styles} key={live.name}>{live.name}</span>
)}
)

function addGuessedLetter(letter){
setGuessLetter(prev=>
  prev.includes(letter)?prev:
  [...prev,letter])
}

function startNewGame(){
  setCurrentWord(getRandomWord())
  setGuessLetter([])
}


const letterElement=currentWord.split('').map((letter,index)=>{
  const shouldRevealLetter=isGameLost|| guessLetter.includes(letter)
  const letterClassName=clsx(
    isGameLost && !guessLetter.includes(letter) &&"missed-letters"
  )
return <span className={letterClassName} key={index}>{shouldRevealLetter? letter.toUpperCase():""}</span>
})
const keyboardElenent=alphabet.split("").map(key=> {
  const isGussed=guessLetter.includes(key)
  const isCorrect=isGussed && currentWord.includes(key)
  const isWrong=isGussed && !currentWord.includes(key)
 const className=clsx({
    correct:isCorrect,
    wrong:isWrong
  })

  return(<button 
    key={key}
    className={className}
    disabled={isGameOver}
   
    onClick={()=>addGuessedLetter(key)}>{key.toUpperCase()}</button>
)})



const gamestatusClaaa=clsx("game-status",{
  won:isGameWon,
  lost:isGameLost,
  farewell: !isGameOver && isLastGussedIncorrect
})
 function gameStatus(){
  const lang = languages[wrongGuessCount - 1]
  if(!isGameOver && isLastGussedIncorrect){
    return(
    wrongGuessCount>0 &&<p className="farewell-message">
    {getFarewellText(languages[wrongGuessCount-1].name)}
      </p>
  )
  }
   if(isGameWon){
    return (
  <>
  <h2>You Win</h2>
  <p>Well Done! 🎉</p>
  </>)}
 if(isGameLost){
return (
  <>
  <h2>You Lost</h2>
  <p>Try Again you can do it</p>
  </>
)
}
return null
}


  return(
    <main>
    {
      isGameWon&&
      <Confetti
    
      />
    }

    <header>
      <h1>Assembly: Endgame
      </h1>

      <p className="guess-text">Guess the word within 8 attempts to keep the progreaming world safe from Assembly!</p>
      </header>
     <section className={gamestatusClaaa}
     aria-live="polite"
     role="status">

      {gameStatus()}
      
      </section>
      <section className="languages-chip">
        {languagesElements}
      </section>
      <section className="word">
        {letterElement}
      </section>
      {/* Combine visually hidden aria live  region forscreen*/}
     <section className="sro"
     aria-live="polite"
     role="status">
    
     <p>{currentWord.includes(lastGussedLetter)? `correct the letter ${lastGussedLetter}`:`sorry the letter ${lastGussedLetter} is not in the word`}
    you have {languages.length-1} left

     </p>
     <p>Current word {currentWord.split("").map(letter=>
      guessLetter.includes(letter)? letter+"." : "blank"
     ).join(" ")}</p>

     </section>


      <section className="keyboard">
        {keyboardElenent}
      </section>
     {isGameOver&& <button onClick={startNewGame} className="new-game">New Game</button>}
    </main>
  )
}