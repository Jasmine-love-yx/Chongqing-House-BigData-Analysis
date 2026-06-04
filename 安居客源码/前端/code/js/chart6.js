document.addEventListener('DOMContentLoaded', async function () {
    const data = await request('yearAnalysisDF')
    data.sort((a, b) => {
        if (a.year === "未知") return 1;
        if (b.year === "未知") return -1;
        return parseInt(a.year) - parseInt(b.year)
    });
    const m2R2Data = data.map(function (item) {
        return {
            value: item.house_count,
            name: item.year,
        };
    });
    const total = m2R2Data.reduce((a, b) => {
        return a + b.value * 1
    }, 0);
    const chartData = m2R2Data.slice(0, 5)
    const chart6Container = document.getElementById('chart6');
    const chart6 = echarts.init(chart6Container);
    const option = {
        backgroundColor: '',
        title: [
            {
                text: '房源年份占比',
                textStyle: {
                    fontSize: 14,
                    color: "#d6d6d6"
                },
                left: "2%"
            },
            {
                text: '合计',
                subtext: total + '个',
                textStyle: {
                    fontSize: 20,
                    color: "666"
                },
                subtextStyle: {
                    fontSize: 20,
                    color: '666'
                },
                textAlign: "center",
                x: '34.5%',
                y: '44%',
            }
        ],
        tooltip: {
            trigger: 'item',
            formatter: params => params.seriesName + "<br/>" +
                params.marker + "" + params.data.name + "<br/>" +
                "数量：" + params.data.value + "套<br/>" +
                "占比：" + params.percent + "%"
        },
        legend: {
            type: "scroll",
            orient: 'vertical',
            left: '70%',
            align: 'left',
            top: 'middle',
            textStyle: {
                color: '#8C8C8C'
            },
            height: 250,
            data: m2R2Data.map(function (item) {
                return item.name;
            })
        },
        series: [
            {
                name: '房源年份统计（单位：套）',
                type: 'pie',
                center: ['35%', '50%'],
                radius: ['40%', '65%'],
                clockwise: false,
                avoidLabelOverlap: false,
                label: {
                    normal: {
                        show: true,
                        position: 'outer',
                        formatter: function (parms) {
                            return parms.data.name
                        }
                    }
                },
                labelLine: {
                    normal: {
                        length: 5,
                        length2: 3,
                        smooth: true,
                    }
                },
                data: chartData
            }
        ]
    };
    chart6.setOption(option);

    let currentIndex = 4;
    setInterval(function () {
        currentIndex = (currentIndex + 1) % m2R2Data.length;
        chartData.shift();
        chartData.push(m2R2Data.slice(currentIndex - 4, currentIndex + 1));
        chart6.setOption({
            series: [
                { data: chartData.flat() }
            ]
        });
    }, 3000); 
    window.addEventListener('resize', function () {
        chart6.resize();
    });
});
