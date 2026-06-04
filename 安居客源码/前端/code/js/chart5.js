document.addEventListener('DOMContentLoaded', async function () {
    var uploadedDataURL = "data/chongqing_map.json";


    var colors = [
        ["#1DE9B6", "#F46E36", "#04B9FF", "#5DBD32", "#FFC809", "#FB95D5", "#BDA29A", "#6E7074", "#546570", "#C4CCD3"],
        ["#37A2DA", "#67E0E3", "#32C5E9", "#9FE6B8", "#FFDB5C", "#FF9F7F", "#FB7293", "#E062AE", "#E690D1", "#E7BCF3", "#9D96F5", "#8378EA", "#8378EA"],
        ["#DD6B66", "#759AA0", "#E69D87", "#8DC1A9", "#EA7E53", "#EEDD78", "#73A373", "#73B9BC", "#7289AB", "#91CA8C", "#F49F42"],
    ];

    var colorIndex = 0;
    $(function () {
        var geoCoordMap = {
            '北碚': [106.50, 29.81],
            '城口': [108.6520475, 31.90676506],
            '大足': [105.7692868, 29.65392091],
            '垫江': [107.4004904, 30.24903189],
            '丰都': [107.7461781, 29.91492542],
            '奉节': [109.3758974, 30.98202119],
            '合川': [106.2833096, 30.09766756],
            '江北': [106.6214893, 29.64821182],
            '江津': [106.2647885, 28.98483627],
            '开州': [108.1818518, 31.29466521],
            '南岸': [106.6379653, 29.47704825],
            '南川': [107.1406799, 29.12047319],
            '彭水': [108.2573507, 29.36444557],
            '綦南': [106.8036647, 28.96872774],
            '黔江': [108.7559876, 29.44290625],
            '石柱': [108.2438988, 30.07512144],
            '市区': [106.4377397, 29.52648606],
            '铜梁': [106.0616035, 29.81036286],
            '潼南': [105.8116920, 30.13795513],
            '万州': [108.0828876, 30.73353669],
            '巫山': [109.8779184, 31.09568937],
            '巫溪': [109.2970739, 31.48090521],
            '武隆': [107.6831317, 29.36831708],
            '秀山': [108.9997005, 28.49462861],
            '永川': [105.8347961, 29.41042605],
            '酉阳': [108.7911679, 28.88330557],
            '云阳': [108.7533957, 30.96025875],
            '长寿': [107.24, 29.95],
            '忠县': [107.9279014, 30.33522658],
            '川东': [107.3488646, 29.68233099]
        };


        var data = [{ "district": "江北", "house_count": 3135, "avg_total_price": 132.05, "avg_unit_price": 14311.9 }, { "district": "巴南", "house_count": 3135, "avg_total_price": 111.92, "avg_unit_price": 11045.53 }, { "district": "璧山", "house_count": 3103, "avg_total_price": 85.01, "avg_unit_price": 7401.87 }, { "district": "九龙坡", "house_count": 3075, "avg_total_price": 112.34, "avg_unit_price": 12222.05 }, { "district": "永川", "house_count": 3059, "avg_total_price": 64.7, "avg_unit_price": 5938.32 }, { "district": "渝中", "house_count": 3015, "avg_total_price": 118.64, "avg_unit_price": 13656.43 }, { "district": "江津", "house_count": 2993, "avg_total_price": 63.73, "avg_unit_price": 5834.6 }, { "district": "万州", "house_count": 2776, "avg_total_price": 72.69, "avg_unit_price": 6575.26 }, { "district": "北碚", "house_count": 2684, "avg_total_price": 122.39, "avg_unit_price": 11376.44 }, { "district": "渝北", "house_count": 2475, "avg_total_price": 143.59, "avg_unit_price": 13527.82 }, { "district": "南岸", "house_count": 2415, "avg_total_price": 119.71, "avg_unit_price": 12637.08 }, { "district": "合川", "house_count": 533, "avg_total_price": 86.8, "avg_unit_price": 6716.37 }, { "district": "云阳", "house_count": 341, "avg_total_price": 93.34, "avg_unit_price": 8322.76 }, { "district": "丰都", "house_count": 321, "avg_total_price": 53.39, "avg_unit_price": 5183.52 }, { "district": "武隆", "house_count": 249, "avg_total_price": 49.2, "avg_unit_price": 7268.24 }, { "district": "忠县", "house_count": 225, "avg_total_price": 46.07, "avg_unit_price": 4660.9 }, { "district": "秀山", "house_count": 188, "avg_total_price": 66.17, "avg_unit_price": 6197.13 }, { "district": "奉节", "house_count": 148, "avg_total_price": 70.25, "avg_unit_price": 7017.68 }, { "district": "黔江", "house_count": 89, "avg_total_price": 63.59, "avg_unit_price": 6049.67 }, { "district": "彭水", "house_count": 57, "avg_total_price": 62.82, "avg_unit_price": 5657.4 }, { "district": "万盛", "house_count": 18, "avg_total_price": 43.38, "avg_unit_price": 6159.06 }]

        /*柱子Y名称*/
        var voltageLevel = ["全部", "房屋数量", "总价均值", "单价均值"];
        var mapData = [];
        var barData = [];
        var categoryData = [];
        for (var i = 0; i < voltageLevel.length; i++) {
            mapData.push([]);
            barData.push([]);
            categoryData.push([]);
            for (var key in geoCoordMap) {
                var districtData = data.find(item => item.district === key);
                categoryData[i].push(key);

                if (i === 0) {
                    mapData[i].push({
                        "year": voltageLevel[i],
                        "name": key,
                        "value": districtData ? districtData.avg_total_price : 0
                    });
                    barData[i].push(districtData ? districtData.avg_total_price : 0);
                } else if (i === 1) {
                    mapData[i].push({
                        "year": voltageLevel[i],
                        "name": key,
                        "value": districtData ? districtData.house_count : 0
                    });
                    barData[i].push(districtData ? districtData.house_count : 0);
                } else if (i === 2) {
                    mapData[i].push({
                        "year": voltageLevel[i],
                        "name": key,
                        "value": districtData ? districtData.avg_total_price : 0
                    });
                    barData[i].push(districtData ? districtData.avg_total_price : 0);
                } else {
                    mapData[i].push({
                        "year": voltageLevel[i],
                        "name": key,
                        "value": districtData ? districtData.avg_unit_price : 0
                    });
                    barData[i].push(districtData ? districtData.avg_unit_price : 0);
                }

            }
        }
        console.log(barData);
        $.getJSON(uploadedDataURL, function (geoJson) {
            echarts.registerMap('xianyang3', geoJson);
            var convertData = function (data) {
                var res = [];
                for (var i = 0; i < data.length; i++) {
                    var geoCoord = geoCoordMap[data[i].name];
                    if (geoCoord) {
                        res.push({
                            name: data[i].name,
                            value: geoCoord.concat(data[i].value)
                        });
                    }
                }
                return res;
            };

            var convertToLineData = function (data) {
                var res = [];
                for (var i = 0; i < data.length; i++) {
                    var dataItem = data[i];
                    var fromCoord = geoCoordMap[dataItem.name];
                    var toCoord = [106.55, 29.57]; //市区
                    if (fromCoord && toCoord) {
                        res.push([{
                            coord: fromCoord,
                            value: dataItem.value
                        }, {
                            coord: toCoord,
                        }]);
                    }
                }
                return res;
            };

            const chart5Container = document.getElementById("chart5")
            const chart5 = echarts.init(chart5Container);

            var optionXyMap01 = {
                timeline: {
                    data: voltageLevel,
                    axisType: 'category',
                    autoPlay: true,
                    playInterval: 3000,
                    left: '10%',
                    right: '10%',
                    bottom: '0',
                    width: '80%',
                    //  height: null,
                    label: {
                        normal: {
                            textStyle: {
                                color: '#ddd'
                            }
                        },
                        emphasis: {
                            textStyle: {
                                color: '#d6d6d6'
                            }
                        }
                    },
                    symbolSize: 10,
                    lineStyle: {
                        color: '#555'
                    },
                    checkpointStyle: {
                        borderColor: '#777',
                        borderWidth: 2
                    },
                    controlStyle: {
                        showNextBtn: true,
                        showPrevBtn: true,
                        normal: {
                            color: '#d6d6d6',
                            borderColor: '#d6d6d6'
                        },
                        emphasis: {
                            color: '#aaa',
                            borderColor: '#aaa'
                        }
                    },

                },
                baseOption: {
                    animation: true,
                    animationDuration: 1000,
                    animationEasing: 'cubicInOut',
                    animationDurationUpdate: 1000,
                    animationEasingUpdate: 'cubicInOut',
                    grid: {
                        right: '1%',
                        top: '15%',
                        bottom: '10%',
                        width: '20%'
                    },
                    tooltip: {
                        trigger: 'axis', // hover触发器
                        axisPointer: { // 坐标轴指示器，坐标轴触发有效
                            type: 'shadow', // 默认为直线，可选为：'line' | 'shadow'
                            shadowStyle: {
                                color: 'rgba(150,150,150,0.1)' //hover颜色
                            }
                        }
                    },
                    geo: {
                        show: true,
                        map: 'xianyang3',
                        roam: true,
                        zoom: 1,
                        center: [108.5, 30],  //中心点
                        label: {
                            emphasis: {
                                show: false
                            }
                        },
                        itemStyle: {
                            normal: {
                                borderColor: 'rgba(147, 235, 248, 1)',
                                borderWidth: 1,
                                areaColor: {
                                    type: 'radial',
                                    x: 0.5,
                                    y: 0.5,
                                    r: 0.5,
                                    colorStops: [{
                                        offset: 0,
                                        color: 'rgba(147, 235, 248, 0)' // 0% 处的颜色
                                    }, {
                                        offset: 1,
                                        color: 'rgba(147, 235, 248, .2)' // 100% 处的颜色
                                    }],
                                    globalCoord: false // 缺省为 false
                                },
                                // shadowColor: 'rgba(128, 217, 248, 1)',
                                // shadowColor: 'rgba(255, 255, 255, 1)',
                                // shadowOffsetX: -2,
                                // shadowOffsetY: 2,
                                // shadowBlur: 10
                            },
                            emphasis: {
                                areaColor: '#389BB7',
                                borderWidth: 0
                            }
                        }
                    },
                },
                options: []

            };
            for (var n = 0; n < voltageLevel.length; n++) {
                optionXyMap01.options.push({
                    backgroundColor: '',
                    title: [
                        {
                            text: '重庆房源分布',
                            left: 'center',
                            textStyle: {
                                color: '#d6d6d6'
                            }
                        },
                        {
                            id: 'statistic',
                            text: voltageLevel[n] + "统计情况",
                            left: '75%',
                            top: '5%',
                            textStyle: {
                                color: '#d6d6d6',
                                fontSize: 15
                            }
                        }
                    ],
                    xAxis: {
                        type: 'value',
                        scale: true,
                        position: 'top',
                        show: false,
                        min: 0,
                        boundaryGap: false,
                        splitLine: {
                            show: false
                        },
                        axisLine: {
                            show: false
                        },
                        axisTick: {
                            show: false
                        },
                        axisLabel: {
                            margin: 2,
                            textStyle: {
                                color: '#aaa'
                            }
                        },
                    },
                    yAxis: {
                        type: 'category',
                        nameGap: 16,
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#ddd'
                            }
                        },
                        axisTick: {
                            show: false,
                            lineStyle: {
                                color: '#ddd'
                            }
                        },
                        axisLabel: {
                            interval: 0,
                            textStyle: {
                                color: '#ddd'
                            }
                        },
                        data: categoryData[n]
                    },
                    series: [
                        {
                            // name: 'light',
                            type: 'scatter',
                            coordinateSystem: 'geo',
                            data: convertData(mapData[n]),
                            symbolSize: function (val) {
                                if (val[2] > 10000) {
                                    return val[2] / 10000;
                                } else if (val[2] > 5000) {
                                    return val[2] / 2000;
                                } else if (val[2] > 1000) {
                                    return val[2] / 1000
                                } else if (val[2] > 500) {
                                    return val[2] / 200
                                } else if (val[2] > 100) {
                                    return val[2] / 100
                                } else if (val[2] > 50) {
                                    return val[2] / 20
                                }
                                else {
                                    return val[2] / 10;
                                }
                            },
                            itemStyle: {
                                normal: {
                                    color: colors[colorIndex][n]
                                }
                            }
                        },
                        {
                            type: 'map',
                            map: 'xianyang3',
                            geoIndex: 0,
                            aspectScale: 0.75, //长宽比
                            showLegendSymbol: false, // 存在legend时显示
                            label: {
                                normal: {
                                    show: false
                                },
                                emphasis: {
                                    show: false,
                                    textStyle: {
                                        color: '#d6d6d6'
                                    }
                                }
                            },
                            roam: true,
                            itemStyle: {
                                normal: {
                                    areaColor: '#031525',
                                    borderColor: '#d6d6d6FFF',
                                },
                                emphasis: {
                                    areaColor: '#2B91B7'
                                }
                            },
                            animation: false,
                            data: convertToLineData(mapData[n])
                        },
                        {
                            //  name: 'Top 5',
                            type: 'effectScatter',
                            coordinateSystem: 'geo',
                            data: convertData(mapData[n].sort(function (a, b) {
                                return b.value - a.value;
                            }).slice(0, 20)),
                            symbolSize: function (val) {
                                return val[2] / 100;
                            },
                            showEffectOn: 'render',
                            rippleEffect: {
                                brushType: 'stroke'
                            },
                            hoverAnimation: true,
                            label: {
                                normal: {
                                    formatter: '{b}',
                                    position: 'right',
                                    show: true
                                }
                            },
                            itemStyle: {
                                normal: {
                                    color: colors[colorIndex][n],
                                    shadowBlur: 5,
                                    shadowColor: colors[colorIndex][n]
                                }
                            },
                            zlevel: 1
                        },
                        // {
                        //     type: 'lines',
                        //     zlevel: 2,
                        //     effect: {
                        //         show: true,
                        //         period: 4, //箭头指向速度，值越小速度越快
                        //         trailLength: 0.02, //特效尾迹长度[0,1]值越大，尾迹越长重
                        //         symbol: 'arrow', //箭头图标
                        //         symbolSize: 2, //图标大小
                        //     },
                        //     lineStyle: {
                        //         normal: {
                        //             color: colors[colorIndex][n],
                        //             width: 1, //尾迹线条宽度
                        //             opacity: 1, //尾迹线条透明度
                        //             curveness: .3 //尾迹线条曲直度
                        //         }
                        //     },
                        //     data: convertToLineData(mapData[n])
                        // },
                        {
                            zlevel: 1.5,
                            type: 'bar',
                            symbol: 'none',
                            itemStyle: {
                                normal: {
                                    color: colors[colorIndex][n]
                                }
                            },
                            data: barData[n]
                        }
                    ]
                })
            }
            chart5.setOption(optionXyMap01);

            window.addEventListener('resize', function () {
                chart5.resize();
            });
        });
    });

});
