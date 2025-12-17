import { useState, useMemo, type ChangeEvent } from "react"
import React from "react"
import { useBudget } from "../hooks/useBudget"


export default function BudgetForm() {

    //Creamos un useState local para validar el formulario, si pasa, escribimos en el reducer
    const [budget, setBudget] = useState(0)
    const {dispatch} = useBudget()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber)
    }

    const isValid = useMemo(() => {
        return isNaN(budget) || budget <= 0
    }, [budget])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({type: 'AddBudget', payload: {budget}})
    }

  return (
    <form action="" className="space-7-5" onSubmit={handleSubmit}>
        <div className="flex flex-col space-y-5">
            <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                Definir Presupuesto
            </label>
            <input type="number"
                    className="w-full bg-white border border-gray-200 p-2" 
                    placeholder="Define tu presupuesto"
                    name="budget"
                    id="budgetID"
                    value={budget}
                    onChange={handleChange}/>
        </div>
        <input type="submit"
                value="Definir presupuesto"
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer uppercase text-white font-black w-full p-2 mt-5
                disabled:opacity-40" 
                disabled={isValid}/>
    </form>
  )
}
