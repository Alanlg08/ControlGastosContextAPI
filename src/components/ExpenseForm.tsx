import React, { useEffect } from 'react'
import { categories } from '../data/Categories'
import DatePicker from 'react-date-picker'
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import { useState } from 'react'
import type { DraftExpense, Value } from '../types'
import ErrorMensage from './ErrorMensage'
import { useBudget } from '../hooks/useBudget'


export default function ExpenseForm() {

    const [expense, setExpense] = useState<DraftExpense>({
        amount: '',
        expenseName: '',
        category: '',
        date: new Date()
    })

    const [error, setError] = useState('')
    const [previousAmount, setPreviousAmount] = useState(0)
    const {dispatch, state, remainingBudget} = useBudget()

    useEffect(() => {
        if (state.editingId) {
            const editingExpense = state.expenses.filter( currentExpense => currentExpense.id === state.editingId)[0]
            setExpense(editingExpense)
            setPreviousAmount(Number(editingExpense.amount))
        }
    }, [state.editingId])


    const handleChange = (e : React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target
        const isAmountField = ['amount'].includes(name)
        setExpense({
            ...expense,
            [name] : isAmountField ? +value : value
        })
    }

    const handleChangeDate = (value : Value) => {
        setExpense({
            ...expense,
            date: value
        })
    }

    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // validar
        if (Object.values(expense).includes('')) {
            setError('Todos los campos son obligatorios')
            return
        }
        //Validar que no se hay que pasar del limite
        // la validacion del if igual toma cuando se edita, ya que igual se toma el valor del amount que se edita y no se hace de lado
        if ((Number(expense.amount) - previousAmount) > remainingBudget) {
            setError(`Ese gasto rebasa el presupuesto, solo te quedan ${remainingBudget}`)
            return
        }        
        // Agregar nuevo gasto o actualizar
        if (state.editingId) {
            // para obtener el id de edicion, se lo pasamos de editingId, y lo defaultMaxListeners, lo tomamos del cuerpo de expense
            dispatch({type: 'UpdateExpense', payload: {expense: {id: state.editingId, ...expense}}})
        } else {
            dispatch({type: 'AddExpense', payload: {expense}})
        }

        //Reiniciar el state
        setExpense({
            amount: '',
            expenseName: '',
            category: '',
            date: new Date()
        })
        setPreviousAmount(0)
    }

    

  return (
    <form action=""
    className='space-y-5'
    onSubmit={handleSubmit}>

        <legend className='uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2'>
            {state.editingId ? 'Editar Gasto' : 'Nuevos Gasto'}
        </legend>

        <div className='flex flex-col gap-2'>
            {error && <ErrorMensage>{error}</ErrorMensage>}
            <label htmlFor="expenseName" className='text-xl'>Nombre Gasto:</label>
            <input type="text" id='expenseName' placeholder='Agrega el nombre del gasto' className='bg-slate-100 p-2' 
            name='expenseName' value={expense.expenseName} onChange={handleChange}/>
        </div>
        <div className='flex flex-col gap-2'>
            <label htmlFor="amount" className='text-xl'>Cantidad:</label>
            <input type="number" id='amount' placeholder='Agrega la cantidad del gasto: ej. 300' className='bg-slate-100 p-2' 
            name='amount' value={expense.amount} onChange={handleChange}/>
        </div>
        <div className='flex flex-col gap-2'>
            <label htmlFor="category" className='text-xl'>Categoria:</label>
            <select id="category" className='bg-slate-100 p-2' name='category' value={expense.category} onChange={handleChange}>
                <option value="">-- Seleccione --</option>
                {categories.map( category => (
                    <option value={category.id} key={category.id}>{category.name}</option>
                ))}
            </select>
        </div>
        <div className='flex flex-col gap-2'>
            <label htmlFor="expenseName" className='text-xl'>Fecha Gasto:</label>
            <DatePicker
                className="bg-slate-100 p-2 border-0"
                value={expense.date}
                onChange={handleChangeDate}
            />
        </div>
        <input type="submit" className='bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg hover:bg-blue-700' 
                value={state.editingId ? 'Guardar Cambios' : 'Registrar Gasto'} />
        
    </form>
  )
}
