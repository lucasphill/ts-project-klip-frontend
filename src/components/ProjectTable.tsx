const ProjectTable = () => {
  return (
    <section className="">
        <div className="flex flex-col">
            <div className="overflow-x-auto">
                <div className="inline-block w-full">
                    <div className="overflow-hidden md:rounded-2xl shadow-lg/30">
                        <table className="min-w-full">
                            <thead className="bg-zinc-50 dark:bg-zinc-800/80 backdrop-blur-md">
                                <tr>
                                    <th scope="col" className="py-3.5 px-4 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                        Title
                                    </th>

                                    <th scope="col" className="px-12 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                        Project
                                    </th>

                                    <th scope="col" className="px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                        About
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-zinc-200 dark:divide-zinc-700 dark:dark:bg-zinc-900/90 backdrop-blur-md">
                                <tr>
                                    <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                        <div>
                                            title
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                        <div>
                                            Project
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                        <div>
                                            About
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ProjectTable;