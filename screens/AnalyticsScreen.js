import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions
} from 'react-native';
import { PieChart, BarChart } from 'react-native-chart-kit';
import { useExpenses } from '../context/ExpenseContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, getCurrentMonth, calculatePercentage } from '../utils/helpers';
import { COLORS, CHART_COLORS } from '../utils/constants';

const screenWidth = Dimensions.get('window').width;

const AnalyticsScreen = () => {
  const { getTotalExpenses, getRemainingBudget, getExpensesByCategory, getCurrentMonthExpenses } = useExpenses();
  const { userData } = useAuth();

  const totalExpenses = getTotalExpenses();
  const remainingBudget = getRemainingBudget();
  const expensesByCategory = getExpensesByCategory();
  const currentMonthExpenses = getCurrentMonthExpenses();
  const monthlyBudget = userData?.monthlyBudget || 0;

  // Prepare pie chart data
  const pieChartData = expensesByCategory.map((item, index) => ({
    name: item.category,
    population: item.amount,
    color: CHART_COLORS[index % CHART_COLORS.length],
    legendFontColor: '#7F7F7F',
    legendFontSize: 12,
  }));

  // Prepare bar chart data for daily spending (last 7 days)
  const getLast7DaysData = () => {
    const data = [];
    const labels = [];
    
    for (let i = 3; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayExpenses = currentMonthExpenses.filter(expense => 
        expense.date === dateStr
      );
      
      const dayTotal = dayExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      data.push(dayTotal);
      const monthShort = date.toLocaleString('en-US', { month: 'short' });
      labels.push(`${date.getDate()} ${monthShort}`);
    }
    
    return { data, labels };
  };

  const { data: barChartData, labels: barChartLabels } = getLast7DaysData();

  const chartConfig = {
    backgroundColor: COLORS.surface,
    backgroundGradientFrom: COLORS.surface,
    backgroundGradientTo: COLORS.surface,
    color: (opacity = 1) => `rgba(46, 134, 171, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
    style: {
      borderRadius: 15
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: COLORS.primary
    }
  };

  const barChartConfig = {
    backgroundColor: COLORS.surface,
    backgroundGradientFrom: COLORS.surface,
    backgroundGradientTo: COLORS.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(46, 134, 171, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
    style: {
      borderRadius: 15
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: COLORS.primary
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>{getCurrentMonth()}</Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Spent</Text>
          <Text style={styles.summaryValue}>{formatCurrency(totalExpenses)}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Budget Used</Text>
          <Text style={styles.summaryValue}>
            {monthlyBudget > 0 ? calculatePercentage(totalExpenses, monthlyBudget) : 0}%
          </Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Remaining</Text>
          <Text style={[
            styles.summaryValue,
            { color: remainingBudget >= 0 ? COLORS.success : COLORS.error }
          ]}>
            {formatCurrency(remainingBudget)}
          </Text>
        </View>
      </View>

      {/* Category Breakdown */}
      {pieChartData.length > 0 && (
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Spending by Category</Text>
          <PieChart
            data={pieChartData}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            center={[10, 0]}
            absolute
          />
        </View>
      )}

      {/* Weekly Trend */}
      {barChartData.length > 0 && (
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Last 7 Days Spending</Text>
          <BarChart
            data={{
              labels: barChartLabels,
              datasets: [{
                data: barChartData
              }]
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={barChartConfig}
            verticalLabelRotation={0}
            showValuesOnTopOfBars
            fromZero
          />
        </View>
      )}

      {/* Category Details */}
      <View style={styles.categoryCard}>
        <Text style={styles.chartTitle}>Category Breakdown</Text>
        {expensesByCategory.map((item, index) => (
          <View key={item.category} style={styles.categoryItem}>
            <View style={styles.categoryInfo}>
              <View 
                style={[
                  styles.categoryColor, 
                  { backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }
                ]} 
              />
              <Text style={styles.categoryName}>{item.category}</Text>
            </View>
            <View style={styles.categoryAmount}>
              <Text style={styles.categoryValue}>{formatCurrency(item.amount)}</Text>
              <Text style={styles.categoryPercentage}>
                {totalExpenses > 0 ? calculatePercentage(item.amount, totalExpenses) : 0}%
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Insights */}
      <View style={styles.insightsCard}>
        <Text style={styles.chartTitle}>Insights</Text>
        <View style={styles.insightItem}>
          <Text style={styles.insightText}>
            {expensesByCategory.length > 0 
              ? `Your highest spending category is ${expensesByCategory[0].category}`
              : 'Add some expenses to see insights'
            }
          </Text>
        </View>
        <View style={styles.insightItem}>
          <Text style={styles.insightText}>
            {monthlyBudget > 0 
              ? `You've used ${calculatePercentage(totalExpenses, monthlyBudget)}% of your monthly budget`
              : 'Set a monthly budget to track your spending goals'
            }
          </Text>
        </View>
        <View style={styles.insightItem}>
          <Text style={styles.insightText}>
            {currentMonthExpenses.length > 0 
              ? `Average expense: ${formatCurrency(totalExpenses / currentMonthExpenses.length)}`
              : 'No expenses recorded this month'
            }
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  chartCard: {
    backgroundColor: COLORS.surface,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: COLORS.surface,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    color: COLORS.text,
  },
  categoryAmount: {
    alignItems: 'flex-end',
  },
  categoryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  categoryPercentage: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  insightsCard: {
    backgroundColor: COLORS.surface,
    margin: 20,
    marginTop: 0,
    marginBottom: 40,
    padding: 20,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  insightItem: {
    paddingVertical: 8,
  },
  insightText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});

export default AnalyticsScreen;
