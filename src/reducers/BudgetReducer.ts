import type { Category, DraftExpense, Expense } from "../types"
import {v4 as uuidv4} from 'uuid'

export type BudgetActions = 
 {type: 'AddBudget', payload: {budget: number} } |
 {type: 'ShowModal'} |
 {type: 'CloseModal'} |
 {type: 'AddExpense', payload: {expense: DraftExpense}} |
 {type: 'RemoveExpense', payload: {id: Expense['id']}} |
 {type: 'GetExpenseById', payload: {id: Expense['id']}} |
 {type: 'UpdateExpense', payload: {expense: Expense}} |
 {type: 'RestarApp'} |
 {type: 'FilterCategory', payload: {id: Category['id']}}

export type BudgetState = {
    budget: number,
    modal: boolean,
    expenses: Expense[],
    editingId: Expense['id'],
    currentCategory: Category['id']
}

const initialExpense = () : Expense[] => {
    const localStorageCart = localStorage.getItem('expenses')
    return localStorageCart ? JSON.parse(localStorageCart) : [] 
}

const initialBudget = () : number => {
    const localStorageBudget = localStorage.getItem('budget')
    return localStorageBudget ? JSON.parse(localStorageBudget) : 0
}

export const initialState : BudgetState = {
    budget: initialBudget(),
    modal: false,
    expenses: initialExpense(),
    editingId: '',
    currentCategory: ''
}

const createExpense = (draftExpense : DraftExpense) : Expense => {
    return {
        ...draftExpense,
        id: uuidv4()
    }
}

export const budgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
) => {
    if (action.type === 'AddBudget') {
            return{
                ...state,
                budget: action.payload.budget
            }
        }
    if (action.type === 'ShowModal') {
        return{
            ...state,
            modal: true
        }
    }
    if (action.type === 'CloseModal') {
        return{
            ...state,
            modal: false,
            editingId: ''
        }
    }
    if (action.type === 'AddExpense') {

        const expense = createExpense(action.payload.expense)

        return{
            ...state,
            expenses: [...state.expenses, expense],
            modal: false
        }
    }
    if (action.type === 'RemoveExpense') {

        return{
            ...state,
            expenses: state.expenses.filter( exp => exp.id !== action.payload.id)
        }
    }
    if (action.type === 'GetExpenseById') {

        return{
            ...state,
            editingId: action.payload.id,
            modal: true
        }
    }
    if (action.type === 'UpdateExpense') {
        return{
            ...state,
            expenses: state.expenses.map( exp => exp.id === action.payload.expense.id ? action.payload.expense : exp),
            modal: false,
            editingId: ''
        }
    }
    if (action.type === 'RestarApp') {
        return{
            ...state,
            budget: 0,
            expenses: [],
        }
    }
    if (action.type === 'FilterCategory') {
        return{
            ...state,
            currentCategory: action.payload.id
        }
    }
    return state
}