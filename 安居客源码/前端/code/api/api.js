// 封装调用接口的get方法
const request = (url) => {
    return new Promise((resolve, reject) => {
        $axios({
            url: `data/${url}.json`,
        }).then(res => {
            if (typeof res === 'string') {
                resolve(res.split("\n").filter(item => item !== '').map(item => JSON.parse(item)))
            } else {
                resolve(res)
            }
        }).catch(err => {
            reject(err)
        })
    })
}
