// Reducer => a function that takes in the old state and an action => new state...
// const transactions = [
//     { id: 1, type: "Income", category: "Salary", amount: 50, date: "Wed Dec 16" },
//     { id: 2, type: "Pets", category: "Pets", amount: 50, date: "Thu Dec 17" },
//     { id: 3, type: "Business", category: "Business", amount: 50, date: "Fri Dec 18" }
// ];  

const contextReducer = (state, action) => {
    let transactions;
    switch(action.type) {
        case 'DELETE_TRANSACTION':
            transactions = state.filter((t) => t.id !== action.payload);
                return transactions;
        case 'ADD_TRANSACTION':
            transactions = [action.payload, ...state];    
            return transactions;
        default:
            return state;
    }

}

export default contextReducer;