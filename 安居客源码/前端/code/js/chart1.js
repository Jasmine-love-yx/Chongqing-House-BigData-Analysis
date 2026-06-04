document.addEventListener('DOMContentLoaded', async function () {
    const data = await request('housing_estate')
    const housingEstateNames = data.map(item => item.housing_estate);

    const chart1Container = document.getElementById('chart1');
    const chart1 = echarts.init(chart1Container);
    const option = {
        title: {
            text: '楼盘房产统计',
            textStyle: {
                fontSize: 14,
                color: "#d6d6d6"
            },
        },
        legend: {
            data: ['房屋数量', '平均总价'],
            top: '6%',
            textStyle: {
                color: "#d6d6d6"
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow',
            },
            formatter: function (params) {
                return `${params[0].name}<br/>房屋数量：${params[0].value}套<br/>平均总价：${params[1].value}万元`;
            }
        },
        grid: {
            top: "50px",
            left: "50px",
            right: "40px",
            bottom: "45px"
        },
        color: ['#5470c6', '#91cc75'], // 自定义线条颜色
        xAxis: {
            type: 'category',
            data: housingEstateNames,
            axisLabel: {
                interval: 0,
                rotate: 20
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '房屋数量',
            },
            {
                type: 'value',
                name: '价格',
                axisLabel: {
                    formatter: '{value}'
                }
            }
        ],
        series: [
            {
                name: '房屋数量',
                type: 'line',
                smooth: true, // 平滑曲线
                data: data.map(item => item.house_count),
                lineStyle: {
                    width: 3, // 线条宽度
                }
            },
            {
                name: '平均总价',
                type: 'line',
                smooth: true,
                yAxisIndex: 1,
                data: data.map(item => item.avg_total_price),
                lineStyle: {
                    width: 3,
                }
            }
        ]
    };
    chart1.setOption(option);
    window.addEventListener('resize', function () {
        chart1.resize();
    });
});
