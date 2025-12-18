import './TableLoader.css'

const TableLoader = () => {
    return (
        // <section className={`bg-zinc-800/80 backdrop-blur-lg md:rounded-2xl pb-6 shadow-lg/30`}> 
        <div id="loading-overlay" className={`p-12 inset-0 z-[100] flex flex-col items-center justify-center`}>
            <div className="tableLoader mb-4"></div>
            <p className="text-black/90 text-sm animate-pulse tracking-wider">CARREGANDO</p>
        </div>
        // </section>
    )
}

export default TableLoader;