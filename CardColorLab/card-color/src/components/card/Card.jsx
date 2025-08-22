import { useEffect, useState } from "react";

const Card = () => {
    const [color, setColor] = useState('#d9b2e9ff');
    const [counter, setCounter] = useState(0);
    const [colors] = useState([
        "#bbccf9ff", "#bbf9c0ff", "#f9f3bbff", "#f9bbbbff", 
        "#d9b2e9ff", "#b2e9e9ff", "#e9d9b2ff", "#c9b2e9ff"
    ]);

    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * colors.length);
        const newColor = colors[randomIndex];
        setColor(newColor);
    }, [counter, colors]);

    const handleClick = () => {
        setCounter(prevCounter => prevCounter + 1);
    };

    return (
        <div className="card-container" style={{ 
            background: color, 
            padding: '20px', 
            borderRadius: '10px', 
            textAlign: 'center',
            minHeight: '200px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'background-color 0.3s ease'
        }}>
            <h2>Hola soy una cartita</h2>
            <p>Pilla como cambio de color ve</p>
            <button 
                onClick={handleClick}
                style={{
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    backgroundColor: '#333',
                    color: 'white',
                    cursor: 'pointer',
                    marginTop: '15px'
                }}
            >
                Cambiar color
            </button>
            <p style={{ marginTop: '10px', fontSize: '14px' }}>
                Veces que has cambiado el color: {counter}
            </p>
        </div>
    );
};

export default Card;