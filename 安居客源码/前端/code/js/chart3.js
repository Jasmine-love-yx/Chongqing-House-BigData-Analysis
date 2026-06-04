document.addEventListener('DOMContentLoaded', async function () {
    let data = await request('detailedStatisticsDF')
    data = data[0]

    const container = document.getElementById('chart3');

    // 映射英文名称到中文
    const nameMapping = {
        "avg_total_price": "平均总价",
        "median_total_price": "中位数总价",
        "stddev_total_price": "总价标准差",
        "max_total_price": "最大总价",
        "min_total_price": "最小总价",
        "avg_unit_price": "平均单价",
        "median_unit_price": "中位数单价",
        "stddev_unit_price": "单价标准差",
        "max_unit_price": "最大单价",
        "min_unit_price": "最小单价"
    };

    // 创建6个 div 元素，每个元素显示一个数值和名称
    for (const key in data) {
        if (data.hasOwnProperty(key)) {
            const value = data[key];
            const dataCard = document.createElement('div');
            dataCard.classList.add('data-card');
            dataCard.innerHTML = `
                    <div class="value">${value}</div>
                    <div class="name">${nameMapping[key]}</div>
                `;
            container.appendChild(dataCard);
        }
    }

});
