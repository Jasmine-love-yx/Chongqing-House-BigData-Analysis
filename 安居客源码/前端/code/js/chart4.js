document.addEventListener('DOMContentLoaded', async function () {
    const data = await request("yearAnalysisDF");

    const chart4Container = document.getElementById('chart4');
    const chart4 = echarts.init(chart4Container, "dark");

    const xData = data.map(x => x.year).sort((a, b) => {
        if (a === "未知") return 1;
        if (b === "未知") return -1;

        return parseInt(a) - parseInt(b);
    });

    const yData1 = data.map(x => x.avg_total_price).slice(0, 5);
    const yData2 = data.map(x => x.avg_unit_price).slice(0, 5);
    // const yData3 = data.map(x=>x.avg_unit_price)    


    const option = {
        backgroundColor: '',
        title: {
            text: '房源年份统计',
            textStyle: {
                fontSize: 14,
                color: "#d6d6d6"
            },
        },
        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: "shadow",
                label: {
                    show: true,
                },
            },
        },
        grid: {
            top: "50px",
            left: "50px",
            right: "40px",
            bottom: "20px"
        },
        legend: {
            data: ["平均总价", "平均单价"],
            top: "6%",
            textStyle: {
                // color: "rgba(250,250,250,0.6)",
                fontSize: 12,
            },
        },
        xAxis: {
            data: xData.slice(0,5),
            axisLine: {
                show: true, //隐藏X轴轴线
                lineStyle: {
                    color: "#26D9FF",
                    width: 2,
                },
            },
            axisTick: {
                show: true, //隐藏X轴刻度
            },
            axisLabel: {
                show: true,
                textStyle: {
                    // color: "rgba(250,250,250,0.6)", //X轴文字颜色
                    fontSize: 12,
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: ["rgba(250,250,250,0.1)", "rgba(250,250,250,0)"],
                },
            },
        },
        yAxis: [
            {
                type: "value",
                // name: "价格",
                // nameTextStyle: {
                //     color: "#ebf8ac",
                //     fontSize: 16,
                // },
                position: "right",
                splitLine: {
                    show: false,
                },
                axisTick: {
                    show: false,
                },
                axisLine: {
                    show: false,
                },
                axisLabel: {
                    show: true,
                    formatter: "{value}", //右侧Y轴文字显示
                    textStyle: {
                        // color: "rgba(250,250,250,0.6)",
                        fontSize: 12,
                    },
                },
            },
            {
                type: "value",
                // name: '数量',
                // nameTextStyle: {
                //     color: "#ebf8ac",
                //     fontSize: 12,
                // },
                splitLine: {
                    show: false,
                },
                axisTick: {
                    show: true,
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "#26D9FF",
                        width: 2,
                    },
                },
                axisLabel: {
                    show: true,
                    textStyle: {
                        // color: "rgba(250,250,250,0.6)",
                        fontSize: 12,
                    },
                },
            },

        ],
        series: [
            {
                name: "平均总价",
                type: "bar",
                barWidth: 15,
                itemStyle: {
                    normal: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            {
                                offset: 0,
                                color: "rgba(61,126,235, 1)",
                            },
                            {
                                offset: 1,
                                color: "rgba(61,126,235, 0)",
                            },
                        ]),
                        borderColor: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            {
                                offset: 0,
                                color: "rgba(160,196,225, 1)",
                            },
                            {
                                offset: 1,
                                color: "rgba(61,126,235, 1)",
                            },
                        ]),
                        borderWidth: 2,
                    },
                },
                data: yData1,
            },
            {
                name: "平均单价",
                type: "line",
                yAxisIndex: 1, //使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用
                smooth: true, //平滑曲线显示
                showAllSymbol: true, //显示所有图形。
                symbol: "circle", //标记的图形为实心圆
                symbolSize: 8, //标记的大小
                itemStyle: {
                    //折线拐点标志的样式
                    color: "#1045A0",
                    borderColor: "#3D7EEB",
                    width: 2,
                    shadowColor: "#3D7EEB",
                    shadowBlur: 4,
                },
                lineStyle: {
                    color: "#3D7EEB",
                    width: 2,
                    shadowColor: "#3D7EEB",
                    shadowBlur: 4,
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                            offset: 0,
                            color: "rgba(61,126,235, 0.5)",
                        },
                        {
                            offset: 1,
                            color: "rgba(61,126,235, 0)",
                        },
                    ]),
                },
                data: yData2,
            },
        ],
    };

    chart4.setOption(option);

    let currentIndex = 4;
    setInterval(function () {
        currentIndex = (currentIndex + 1) % xData.length;

        yData1.shift();
        yData1.push(data[currentIndex].avg_total_price);

        yData2.shift();
        yData2.push(data[currentIndex].avg_unit_price);

        chart4.setOption({
            xAxis: {
                data: xData.slice(currentIndex - 4, currentIndex + 1),
            },
            series: [
                {
                    name: "平均总价",
                    data: yData1,
                },
                {
                    name: "平均单价",
                    data: yData2,
                },
            ],
        });
    }, 3000);



    window.addEventListener('resize', function () {
        chart4.resize();
    });
});
