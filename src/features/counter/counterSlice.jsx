import { createSlice } from '@reduxjs/toolkit';

// function automatically creates action type
// type is a string e.g. {type: "counter/increment"}
// function concatenates name + "/" + reducer
export const counterSlice = createSlice({
    name: 'counter',    // - name of the slice - to build action type
    initialState: {     // - we need to pass initial state for reducers
        value: 0
    },
    reducers: {         // - reducers
        // we have 3 reducers so we will have 3 action types
        // all reducers change the same state - so they are in the same slice
        increment: state => {
            state.value += 1;
        },
        decrement: state => {
            state.value -= 1;
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload;
        }
        // reducerWithImmer: (state, action) => {
        //     state.first.second[action.someId].fourth = action.someValue
        //   }
    }

})

// function also generates action creators named like reducer functions, can check it:
// console.log(counterSlice.actions.increment())

// function als generates slice reducer unction which knows how to respond to all its action types:
// const newState = counterSlice.reducer(
//     { value: 10 },
//     counterSlice.actions.increment()
//   )
//   console.log(newState)
//   // {value: 11}


export const { increment, decrement, incrementByAmount } = counterSlice.actions

// The function below is called a thunk and allows us to perform async logic. It
// can be dispatched like a regular action: `dispatch(incrementAsync(10))`. This
// will call the thunk with the `dispatch` function as the first argument. Async
// code can then be executed and other actions can be dispatched
export const incrementAsync = (amount) => (dispatch) => {
    setTimeout(() => {
        dispatch(incrementByAmount(amount))
    }, 1000)
}

// The function below is called a selector and allows us to select a value from the state.
// Selectors can also be defined inline where they're used instead of in the slice file. For example:
// `useSelector((state) => state.counter.value)`
export const selectCount = (state) => state.counter.value

export default counterSlice.reducer