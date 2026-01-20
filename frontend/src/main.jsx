import React from 'react'
import ReactDOM from 'react-dom/client'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import App from './App'

const theme = extendTheme({
    config: {
        initialColorMode: 'dark',
        useSystemColorMode: false,
    },
    colors: {
        brand: {
            50: '#e3f9f5',
            100: '#c1f0e8',
            200: '#9ce7d9',
            300: '#72dcc8',
            400: '#4dd1b8',
            500: '#38b2ac',
            600: '#2c9a8f',
            700: '#207a71',
            800: '#165a53',
            900: '#0c3a35',
        },
    },
    fonts: {
        heading: '"Noto Sans JP", sans-serif',
        body: '"Noto Sans JP", sans-serif',
    },
    styles: {
        global: {
            body: {
                bg: 'gray.900',
                color: 'white',
            },
        },
    },
})

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ChakraProvider theme={theme}>
            <App />
        </ChakraProvider>
    </React.StrictMode>,
)
