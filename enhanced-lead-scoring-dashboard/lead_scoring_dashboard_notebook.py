
# CRM Lead Scoring Dashboard - Complete Jupyter Notebook Code
# Run each cell step by step

# Cell 1: Import Libraries and Load Data
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import warnings
warnings.filterwarnings('ignore')

# Load the Excel file
df = pd.read_excel("dashexcel.xlsx")

# Cell 2: Data Processing and Cleaning
def process_lead_scoring_data(df):
    """Process and clean the lead scoring data"""

    # Separate Zoho and HubSpot data
    zoho_data = df[['zoho lead score ', 'Ranking']].dropna()
    hubspot_data = df[['HubSpot CRM', 'Ranking.1']].dropna()

    # Process Zoho data with categories
    zoho_categories = []
    current_category = "General"

    for idx, row in df.iterrows():
        zoho_param = row['zoho lead score ']
        if pd.isna(zoho_param):
            continue

        # Check if this is a category header
        if zoho_param in ['Business Scenario', 'Lead scoring', 'Account scoring', 'Contact scoring', 
                          'Scoring in multi-product and cross selling businesses',
                          'Scoring for mutiple customer touchpoints']:
            current_category = zoho_param
        elif not pd.isna(row['Ranking']):
            zoho_categories.append({
                'category': current_category,
                'parameter': zoho_param,
                'score': row['Ranking']
            })

    zoho_df = pd.DataFrame(zoho_categories)

    # Process HubSpot data
    hubspot_df = hubspot_data.rename(columns={
        'HubSpot CRM': 'parameter', 
        'Ranking.1': 'score'
    })

    return zoho_df, hubspot_df

# Process the data
zoho_df, hubspot_df = process_lead_scoring_data(df)

print("Data Loaded Successfully!")
print(f"Zoho Parameters: {len(zoho_df)}")
print(f"HubSpot Parameters: {len(hubspot_df)}")

# Cell 3: Overview Statistics
def display_overview_stats(zoho_df, hubspot_df):
    """Display overview statistics"""

    print("🎯 DASHBOARD OVERVIEW")
    print("=" * 50)

    # Basic stats
    print(f"📊 Total Zoho Parameters: {len(zoho_df)}")
    print(f"📊 Total HubSpot Parameters: {len(hubspot_df)}")
    print(f"📊 Total Parameters: {len(zoho_df) + len(hubspot_df)}")

    # Zoho categories
    print("\n📂 Zoho Categories:")
    category_counts = zoho_df['category'].value_counts()
    for category, count in category_counts.items():
        print(f"   • {category}: {count} parameters")

    # Score impact analysis
    zoho_df['impact'] = zoho_df['score'].apply(lambda x: 
        'High Impact (≥15)' if x >= 15 else 
        'Medium Impact (8-14)' if x >= 8 else 
        'Low Impact (<8)')

    print("\n🎯 Zoho Score Impact Distribution:")
    impact_counts = zoho_df['impact'].value_counts()
    for impact, count in impact_counts.items():
        print(f"   • {impact}: {count} parameters")

    return category_counts, impact_counts

category_counts, impact_counts = display_overview_stats(zoho_df, hubspot_df)

# Cell 4: Zoho Data Analysis and Visualization
def create_zoho_visualizations(zoho_df):
    """Create comprehensive Zoho visualizations"""

    # Set up the plotting area
    fig, axes = plt.subplots(2, 2, figsize=(16, 12))
    fig.suptitle('Zoho CRM Lead Scoring Analysis', fontsize=16, fontweight='bold')

    # 1. Category Distribution (Pie Chart)
    category_counts = zoho_df['category'].value_counts()
    axes[0,0].pie(category_counts.values, labels=category_counts.index, autopct='%1.1f%%')
    axes[0,0].set_title('Parameters by Category')

    # 2. Score Distribution by Category (Box Plot)
    sns.boxplot(data=zoho_df, x='category', y='score', ax=axes[0,1])
    axes[0,1].set_title('Score Distribution by Category')
    axes[0,1].tick_params(axis='x', rotation=45)

    # 3. Impact Level Distribution (Bar Chart)
    zoho_df['impact'] = zoho_df['score'].apply(lambda x: 
        'High (≥15)' if x >= 15 else 
        'Medium (8-14)' if x >= 8 else 
        'Low (<8)')

    impact_counts = zoho_df['impact'].value_counts()
    bars = axes[1,0].bar(impact_counts.index, impact_counts.values, 
                        color=['#ff4444', '#ffaa44', '#44ff44'])
    axes[1,0].set_title('Score Impact Level Distribution')
    axes[1,0].set_ylabel('Number of Parameters')

    # Add value labels on bars
    for bar in bars:
        height = bar.get_height()
        axes[1,0].text(bar.get_x() + bar.get_width()/2., height,
                      f'{int(height)}', ha='center', va='bottom')

    # 4. Top 10 Highest Scoring Parameters
    top_params = zoho_df.nlargest(10, 'score')
    axes[1,1].barh(range(len(top_params)), top_params['score'])
    axes[1,1].set_yticks(range(len(top_params)))
    axes[1,1].set_yticklabels([p[:30] + '...' if len(p) > 30 else p for p in top_params['parameter']])
    axes[1,1].set_title('Top 10 Highest Scoring Parameters')
    axes[1,1].set_xlabel('Score')

    plt.tight_layout()
    plt.show()

    # Interactive Plotly visualization
    print("\n🔥 Interactive Zoho Analysis:")

    # Interactive scatter plot with categories
    fig_interactive = px.scatter(zoho_df, 
                               x='category', 
                               y='score',
                               color='category',
                               size='score',
                               hover_data=['parameter'],
                               title='Zoho Lead Scoring Parameters - Interactive View')

    fig_interactive.update_layout(height=600)
    fig_interactive.show()

    return zoho_df

zoho_analyzed = create_zoho_visualizations(zoho_df)

# Cell 5: HubSpot Data Analysis
def create_hubspot_visualizations(hubspot_df):
    """Create HubSpot visualizations"""

    print("🎯 HUBSPOT CRM ANALYSIS")
    print("=" * 50)

    # Categorize HubSpot parameters
    hubspot_df['type'] = hubspot_df['parameter'].apply(lambda x: 
        'Limit' if 'limit' in x.lower() else 'Activity')

    print("HubSpot Parameter Types:")
    type_counts = hubspot_df['type'].value_counts()
    for ptype, count in type_counts.items():
        print(f"   • {ptype}: {count} parameters")

    # Create visualizations
    fig, axes = plt.subplots(1, 2, figsize=(14, 6))
    fig.suptitle('HubSpot CRM Analysis', fontsize=16, fontweight='bold')

    # 1. Parameter Type Distribution
    axes[0].pie(type_counts.values, labels=type_counts.index, autopct='%1.1f%%')
    axes[0].set_title('Parameter Types')

    # 2. Score Comparison
    hubspot_df_sorted = hubspot_df.sort_values('score', ascending=True)
    bars = axes[1].barh(range(len(hubspot_df_sorted)), hubspot_df_sorted['score'])
    axes[1].set_yticks(range(len(hubspot_df_sorted)))
    axes[1].set_yticklabels([p[:25] + '...' if len(p) > 25 else p for p in hubspot_df_sorted['parameter']])
    axes[1].set_title('HubSpot Parameters by Score')
    axes[1].set_xlabel('Score')

    # Color bars by type
    colors = ['red' if hubspot_df_sorted.iloc[i]['type'] == 'Limit' else 'blue' 
              for i in range(len(hubspot_df_sorted))]
    for bar, color in zip(bars, colors):
        bar.set_color(color)

    plt.tight_layout()
    plt.show()

    # Interactive visualization
    fig_hub = px.bar(hubspot_df_sorted, 
                    x='score', 
                    y='parameter',
                    color='type',
                    title='HubSpot CRM Parameters - Interactive View',
                    orientation='h')

    fig_hub.update_layout(height=500)
    fig_hub.show()

    return hubspot_df

hubspot_analyzed = create_hubspot_visualizations(hubspot_df)

# Cell 6: Comparison Analysis
def create_comparison_analysis(zoho_df, hubspot_df):
    """Create comparison between Zoho and HubSpot"""

    print("⚖️ SYSTEM COMPARISON")
    print("=" * 50)

    # Basic comparison
    print(f"Zoho Total Parameters: {len(zoho_df)}")
    print(f"HubSpot Total Parameters: {len(hubspot_df)}")

    # Score statistics
    print("\n📊 Score Statistics:")
    print("Zoho CRM:")
    print(f"   • Average Score: {zoho_df['score'].mean():.2f}")
    print(f"   • Max Score: {zoho_df['score'].max():.2f}")
    print(f"   • Min Score: {zoho_df['score'].min():.2f}")

    print("HubSpot CRM:")
    print(f"   • Average Score: {hubspot_df['score'].mean():.2f}")
    print(f"   • Max Score: {hubspot_df['score'].max():.2f}")
    print(f"   • Min Score: {hubspot_df['score'].min():.2f}")

    # Create comparison visualization
    fig, axes = plt.subplots(1, 3, figsize=(18, 6))
    fig.suptitle('Zoho vs HubSpot Comparison', fontsize=16, fontweight='bold')

    # 1. Parameter Count Comparison
    systems = ['Zoho', 'HubSpot']
    param_counts = [len(zoho_df), len(hubspot_df)]
    axes[0].bar(systems, param_counts, color=['#1f77b4', '#ff7f0e'])
    axes[0].set_title('Total Parameters')
    axes[0].set_ylabel('Number of Parameters')

    for i, count in enumerate(param_counts):
        axes[0].text(i, count + 0.5, str(count), ha='center', va='bottom', fontweight='bold')

    # 2. Score Distribution Comparison
    axes[1].hist(zoho_df['score'], alpha=0.7, label='Zoho', bins=10)
    axes[1].hist(hubspot_df['score'], alpha=0.7, label='HubSpot', bins=10)
    axes[1].set_title('Score Distribution')
    axes[1].set_xlabel('Score')
    axes[1].set_ylabel('Frequency')
    axes[1].legend()

    # 3. Average Score Comparison
    avg_scores = [zoho_df['score'].mean(), hubspot_df['score'].mean()]
    axes[2].bar(systems, avg_scores, color=['#1f77b4', '#ff7f0e'])
    axes[2].set_title('Average Score')
    axes[2].set_ylabel('Average Score')

    for i, score in enumerate(avg_scores):
        axes[2].text(i, score + 0.5, f'{score:.1f}', ha='center', va='bottom', fontweight='bold')

    plt.tight_layout()
    plt.show()

    # Interactive comparison
    fig_comp = make_subplots(rows=1, cols=2, 
                            subplot_titles=['Zoho Score Distribution', 'HubSpot Score Distribution'])

    fig_comp.add_trace(go.Histogram(x=zoho_df['score'], name='Zoho'), row=1, col=1)
    fig_comp.add_trace(go.Histogram(x=hubspot_df['score'], name='HubSpot'), row=1, col=2)

    fig_comp.update_layout(title_text='Score Distribution Comparison', height=400)
    fig_comp.show()

create_comparison_analysis(zoho_df, hubspot_df)

# Cell 7: Detailed Data Tables
def display_detailed_tables(zoho_df, hubspot_df):
    """Display detailed data tables"""

    print("📋 DETAILED DATA TABLES")
    print("=" * 50)

    print("\n🔵 ZOHO CRM PARAMETERS (Sorted by Score):")
    zoho_display = zoho_df.sort_values('score', ascending=False)
    print(zoho_display.to_string(index=False))

    print("\n🟠 HUBSPOT CRM PARAMETERS (Sorted by Score):")
    hubspot_display = hubspot_df.sort_values('score', ascending=False)
    print(hubspot_display.to_string(index=False))

    # Category-wise analysis for Zoho
    print("\n📂 ZOHO CATEGORY-WISE ANALYSIS:")
    for category in zoho_df['category'].unique():
        cat_data = zoho_df[zoho_df['category'] == category]
        print(f"\n{category.upper()} ({len(cat_data)} parameters):")
        print(f"Average Score: {cat_data['score'].mean():.2f}")
        print(f"Score Range: {cat_data['score'].min():.0f} - {cat_data['score'].max():.0f}")

        # Top parameters in this category
        top_in_cat = cat_data.nlargest(3, 'score')
        print("Top parameters:")
        for _, row in top_in_cat.iterrows():
            print(f"  • {row['parameter']}: {row['score']:.0f}")

    return zoho_display, hubspot_display

zoho_detailed, hubspot_detailed = display_detailed_tables(zoho_df, hubspot_df)

# Cell 8: Export Results
def export_results(zoho_df, hubspot_df):
    """Export processed data to Excel"""

    with pd.ExcelWriter('lead_scoring_analysis.xlsx') as writer:
        zoho_df.to_excel(writer, sheet_name='Zoho_Parameters', index=False)
        hubspot_df.to_excel(writer, sheet_name='HubSpot_Parameters', index=False)

        # Summary sheet
        summary_data = {
            'Metric': ['Total Zoho Parameters', 'Total HubSpot Parameters', 
                      'Zoho Avg Score', 'HubSpot Avg Score',
                      'Zoho Max Score', 'HubSpot Max Score'],
            'Value': [len(zoho_df), len(hubspot_df),
                     zoho_df['score'].mean(), hubspot_df['score'].mean(),
                     zoho_df['score'].max(), hubspot_df['score'].max()]
        }
        summary_df = pd.DataFrame(summary_data)
        summary_df.to_excel(writer, sheet_name='Summary', index=False)

    print("✅ Analysis exported to 'lead_scoring_analysis.xlsx'")
    print("\n📊 Dashboard Complete!")
    print("Run all cells to see the complete analysis.")

export_results(zoho_df, hubspot_df)
