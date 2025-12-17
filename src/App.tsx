import { useEffect } from "react"
import BudgetForm from "./components/BudgetForm"
import { useBudget } from "./hooks/useBudget"
import { useMemo } from "react"
import BudgetTracker from "./components/BudgetTracker"
import ExpenseModal from "./components/ExpenseModal"
import ExpenseList from "./components/ExpenseList"
import FilterByCategory from "./components/FilterByCategory"

function App() {

  const {state} = useBudget()

  useEffect(() => {
    localStorage.setItem('budget', state.budget.toString())
    localStorage.setItem('expenses', JSON.stringify(state.expenses))
  }, [state])

  const isValidObjet = useMemo(() => {
    return state.budget > 0
  }, [state.budget])

  return (
    <>
      <header className="bg-blue-600 py-8 max-h-72">
          <h1 className="uppercase text-center font-black text-4xl text-white">
            PLanificador de gastos
          </h1>
      </header>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg mt-10 p-10">
        {isValidObjet ? <BudgetTracker/> : <BudgetForm/>}
      </div>

      {/* Esto es como un ternario, solamente que si es true pasa si no, no pasa nada */}
      {isValidObjet && (
        <main className="max-w-3xl mx-auto py-10">
          <FilterByCategory/>
          <ExpenseModal/>
          <ExpenseList/>
        </main>
      )}
    </>
  )
}

export default App
