
function Banner() {
    return (
        <aside className="h-full bg-blue-800 hidden md:flex flex-col justify-between text-slate-200">
            <span/>
                <div>
                    <h1 className="p-4 font-bold text-4xl ">MY BIRTHS</h1>
                </div>
                <p className="p-4">&copy; Leonel.tech {new Date().getDate()} / {new Date().getMonth() +1} / {new Date().getFullYear()}   </p>

        </aside>
    );
}
export default Banner
