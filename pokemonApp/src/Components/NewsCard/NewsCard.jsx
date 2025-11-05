import "./NewsCard.css"
import { useState, useEffect } from 'react';
function NewsCard(props) {

    /*
        let auxClass;

        if(props.auxClass != undefined && props.auxClass != null){
            auxClass = props.auxClass;
        } else {
            auxClass = "col-12";
        }

        ES IGUAL A :
    */

    /* 
        Parcialmente igual a :

        let auxClass = props.auxClass != undefined && props.auxClass != null ? props.auxClass : "col-12";
        let auxClass = props.auxClass ? props.auxClass : "col-12";
    */
    
    let Titulo= props.Titulo!=undefined && props.Titulo!=null ? props.Titulo : "ERROR ";
    let imagen= props.imagen;
    let id = imagen ? imagen.split("/")[imagen.split("/").length - 2] : null;
    let direcion="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/"+id+".png";

    const [tipo, setTypes]=useState([]);
        
    useEffect(() => {
        if(id == undefined || id == null) return;
        console.log(id);
        fetch("https://pokeapi.co/api/v2/pokemon/"+id+"/")
        .then((data) => {return data.json()}) 
        .then(response=>{ 
            console.log("RESPONSE:");
            console.log(response.types);
            console.log("..................");
            setTypes(response.types);
            console.log("https://pokeapi.co/api/v2/pokemon/"+id+"/:");
        });
    }, [])

    if(id == undefined || id == null) return;


    return (
        
        <div className="tamaño">
            <div className="card-image-container">
                <a href="#">
                    <div >
                        <img className="tamañoIM" src={direcion} alt="" />
                    </div>
                </a>
            </div>
            <div className="card-category-container">
                <a href="#">
                    tipo: {tipo[0]?.type.name}
                </a>
            </div>
            <div className="card-text-container">
                <a href="#">
                    Nombre: {Titulo}
                </a>
            </div>
        </div>

    );

}

export default NewsCard;