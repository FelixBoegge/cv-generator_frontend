import React, { useState } from "react";

//import useSelector and useDispatch from Redux
import { useSelector, useDispatch } from "react-redux";

//import reducers from counterSlice:
import { increment, decrement, incrementByAmount, incrementAsync, selectCount, } from "./counterSlice";

// css for this component should be in the same dir:
//import styles from './Counter.module.css';

export function Counter() {
    // useSelector - hook which lets extract data from Redux store state.

    // If we had access to a Redux store, we could retrieve the current counter value as:
    // const count = selectCount(store.getState())
    // console.log(count)
    // // 0

    // Our components can't talk to the Redux store directly, because we're not allowed
    // to import it into component files. But, useSelector takes care of talking to the Redux
    // store behind the scenes for us. If we pass in a selector function, it calls
    // someSelector(store.getState()) for us, and returns the result.

    // so we use useSelector with selectCount (from counterSlice) as an argument - to get current value

    //We don't have to only use selectors that have already been exported, either. For example,
    // we could write a selector function as an inline argument to useSelector:
    // const countPlusTwo = useSelector(state => state.counter.value + 2)

    // if we dispatch any action which update Redux store -> useSelector will re-run selector function and force component to re-render

    // WE MUST import { Provider } from 'react-redux'; IN index.js TO USE IT!!!!!
    const count = useSelector(selectCount);

    // we don't have access to Redux store, so we can't store.dispatch(increment())
    // useDispatch - hook which gives us actual dispatch method
    // we can dispatch action when user does something: <button onClick={() => dispatch(increment())} />
    const dispatch = useDispatch()

    // useState - hook from reract - we use it to keep things which are important only in this component
    const [incrementAmount, setIncrementAmount] = useState('2')

    return (
        <div className="container">
            <div className="container">

                <button
                    // this button increments Redux value (via counterSlice)
                    className="btn btn-primary m-3"
                    aria-label="Increment value"
                    onClick={() => dispatch(increment())}
                >
                    +
                </button>
                {/* this span contains current value from Reduc (via counterSlice) */}
                <span className="container">{count}</span>
                <button
                    // this button decrements Redux value (via counterSlice)
                    className="btn btn-primary m-3"
                    aria-label="Decrement value"
                    onClick={() => dispatch(decrement())}
                >
                    -
                </button>
            </div>
            <div>
                <input
                    // BUT this button uses local state (via useState)!
                    className="form-control"
                    aria-label="Set increment amount m-3"
                    value={incrementAmount}
                    onChange={e => setIncrementAmount(e.target.value)}
                />
                <button
                    // this button again increments Redux value (via counterSlice),
                    // but we pass number as argument (it's an action)
                    className="btn btn-primary m-3"
                    onClick={() =>
                        dispatch(incrementByAmount(Number(incrementAmount) || 0))
                    }
                >
                    Add Amount
                </button>
                <button
                    // this button dispatch asynchronous (via counterSlice)
                    className="btn btn-primary m-3"
                    onClick={() => dispatch(incrementAsync(Number(incrementAmount) || 0))}
                >
                    Add Async
                </button>
            </div>
        </div>
    );
}