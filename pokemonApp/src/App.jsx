
import './App.css'


import NewsCard from './Components/NewsCard/NewsCard';
import Header from './Components/Header/Header';
import { useState, useEffect } from 'react';

function App() {
    const [count, setCount]=useState([]);


    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon")
        .then((data) => {return data.json()}) 
        .then(response=>{ 
            console.log(response);
            console.log(response.results[0].name);
            setCount(response);
            console.log(count);
        });
    }, []);

    return (
    <>
    
    <main>
        <div className="container">
            <div></div>
            <div className="row">
                <div className="col-12 col-md-8">
                    <div className="row">
                        {
                            count.results == undefined ?

                            <></>

                            :
                            <NewsCard  Titulo={count.results[0].name} imagen= {count.results[0].url}></NewsCard>
                            

                        }
                        {
                            count.results
                                ? count.results.slice(1, count.length).map((pokemon) => (
                                        <NewsCard auxClass="col-6" Titulo={pokemon.name} imagen={pokemon.url}></NewsCard>
                                    ))
                                : <></>
                        }
                        
                    </div>

                </div>
            </div>
        </div>
    </main>
    <footer></footer>

    </>
    )
}

export default App
