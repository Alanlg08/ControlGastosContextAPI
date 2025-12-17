import { useReducer, createContext, type Dispatch, type ReactNode } from "react"
import { budgetReducer, initialState } from "../reducers/BudgetReducer"
import type { BudgetActions, BudgetState } from "../reducers/BudgetReducer"
import { useMemo } from "react"

type BudgetContextProps = {
    state: BudgetState,
    dispatch: Dispatch<BudgetActions>,
    totalExpenses: number,
    remainingBudget: number
}

type BudgetProviderProps = {
    children: ReactNode
}

//Se debe crear el contexto para pasar el state y el dispatch
export const BudgetContext = createContext<BudgetContextProps>(null!)

//Primero Creamos el provider, que es de donde vienen los datos
export const BudgetProvider = ({children} : BudgetProviderProps) => {
    const [state, dispatch] = useReducer(budgetReducer, initialState)

    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => Number(expense.amount) + total, 0)
        ,[state.expenses])

    const remainingBudget = state.budget - totalExpenses

    return (
        <BudgetContext.Provider
            value={{
                state,
                dispatch,
                totalExpenses,
                remainingBudget
            }}
        >
            {children}
        </BudgetContext.Provider>
    )
}