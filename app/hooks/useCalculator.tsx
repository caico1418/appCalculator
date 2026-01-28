import { useEffect, useRef, useState } from "react"


enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '÷',
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0');

    const [number, setNumber] = useState('0');

    const [prevNumber, setPrevNumber] = useState('0');

    
    const lastOperation = useRef<Operator | undefined>(undefined);

    // limpiar el número cuando cambie la fórmula
    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    }

    // agregar simbolo de menos
    const toggleSign = () => {
        if(number.includes('-')) {
            return setNumber(number.replace('-', ''));
        }

        setNumber('-' + number);
    }

    const deleteLast = () => {
        let currentSign = '';
        let temporalNumber = number;

        if ( number.includes('-') ) {
            currentSign = '-';
            temporalNumber = number.substring(1);
        }

        if ( temporalNumber.length > 1 ) {
            return setNumber(currentSign + temporalNumber.slice(0, -1));
        }

        setNumber('0');
        
    }

    useEffect(() => {
        setFormula(number);
    }, [number]);

    const buildNumber = ( numberString: string ) => {
        
        // 1. Validar si ya existe el punto y se intenta poner otro
        if ( number.includes('.') && numberString === '.' ) return;

        // 2. Lógica especial si el número empieza con '0' o '-0'
        if ( number.startsWith('0') || number.startsWith('-0') ) {

            // Caso: Punto decimal (ej: 0 -> 0.)
            if ( numberString === '.' ) {
                setNumber( number + numberString );

            // Caso: Es otro cero y ya hay punto (ej: 0.0 -> 0.00). Concatenar.
            } else if( numberString === '0' && number.includes('.') ) {
                setNumber( number + numberString );

            // Caso: Es diferente de cero y NO hay punto (ej: 0 -> 5). REEMPLAZAR el 0 inicial.
            } else if( numberString !== '0' && !number.includes('.') ) {
                setNumber( numberString );

            // Caso: Es '0' y no hay punto (ej: 0 -> 0). Evitar "00".
            } else if( numberString === '0' && !number.includes('.') ) {
                setNumber( number ); // No hacemos nada (se queda el 0)
            } else {
                setNumber( number + numberString );
            }

        } else {
            // Caso normal: simplemente concatenar el número
            setNumber( number + numberString );
        }
    }


    return {
        // Props
        formula,
        number,
        prevNumber,

        // Methods
        buildNumber,
        clean,
        toggleSign,
        deleteLast,
    }
}