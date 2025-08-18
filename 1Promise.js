// 异步任务：定时器、Ajax（不按顺序进行）

// 异步任务一定在已经触发的同步任务后执行
console.log('task1...')
console.log('task2...')

setTimeout(() => {
    console.log('TASK4')
}, 0);

console.log('task3...')//如果要用到任务4的值，就必须放进异步任务里，同理后续就可能都要放进去，容易产生多层嵌套

//promise用于解决异步嵌套--写成类似同步

const p1 = new Promise((resolve , reject) => { //resolve即成功，reject即失败
    // resolve('task1成功的消息')
    reject('失败的消息')
})

p1.then( data => { //一旦出发resolve，自动触发then第一个函数，否则触发第二个
    console.log(data)
    return new Promise((resolve , reject ) => { //嵌套异步任务
        //p1成功后，触发p1.then然后执行新的任务，返回值又给到p1.then
        resolve('task2成功的消息')
        // reject('失败的消息')
    })
} , err => {
    console.log('task1失败了')
    throw new Error('task1失败')
})
.then(data => {
    console.log(data)
}, err => {
    console.log('task2失败了')
}
)
// .catch(err => { //一旦then没有第二个函数，触发catch
//     console.log(err)
// })