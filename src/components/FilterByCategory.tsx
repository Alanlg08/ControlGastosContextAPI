import type { ChangeEvent } from "react";
import { categories } from "../data/Categories";
import { useBudget } from "../hooks/useBudget";

export default function FilterByCategory() {

    const {dispatch} = useBudget()
    const handleChange = (e : ChangeEvent<HTMLSelectElement>) => {
        dispatch({type: 'FilterCategory', payload: {id: e.target.value}})
    }

  return (
    <div className='bg-white shadow-lg rounded-lg p-10'>
        <form action=""  className="">
            <div className="flex flex-col md:flex-row md:items-center gap-5">
                <label htmlFor="Category">Filtrar Gastos:</label>
                <select id="Category"
                        className="bg-slate-100 rounded p-3 flex-1"
                        onChange={handleChange}>
                    <option value="">-- Todas las categorias --</option>
                    {categories.map(category => (
                        <option value={category.id}
                                key={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>
        </form>
    </div>
  )
}
