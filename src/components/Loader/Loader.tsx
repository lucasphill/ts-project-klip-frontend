import './Loader.css'


//TODO: CORRIGIR GIRO DO LOADING
const Loader = () => {
    return (
        <div id="loading-overlay" className={`fixed inset-0 z-[100] bg-zinc-300 flex flex-col items-center justify-center transition-opacity duration-700`}>
            <div className="loader mb-4"></div>
            <p className="text-black/90 text-sm animate-pulse tracking-wider">CARREGANDO APLICATIVO KLIP</p>
        </div>
    )
}

export default Loader
