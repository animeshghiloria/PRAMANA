/**
 * Output Agent Service
 * Formats the final response for the frontend
 */

/**
 * Format response for frontend
 * @param {Object} data - Combined data from all previous services
 * @returns {Object} Formatted response
 */
exports.formatResponse = (data) => {
  const { detectionResults, verificationResults, educationalContent } = data;
  
  // Extract the most relevant information from each stage
  return {
    status: 'success',
    result: {
      // Overall assessment
      credibilityScore: Math.round(verificationResults.verifiedCredibilityScore * 100),
      
      // Issues detected
      detectedIssues: verificationResults.verifiedIssues.map(issue => ({
        type: formatIssueType(issue.type),
        confidence: Math.round(issue.confidence * 100),
        details: issue.details
      })),
      
      // Educational content
      explanation: educationalContent.explanation,
      educationalLessons: educationalContent.educationalLessons,
      
      // Sources and references
      trustedSources: verificationResults.trustedSources,
      additionalResources: educationalContent.additionalResources,
      
      // Metadata
      inputType: detectionResults.inputType,
      timestamp: new Date().toISOString()
    }
  };
};

/**
 * Format issue type to be more user-friendly
 * @param {string} issueType - Technical issue type
 * @returns {string} User-friendly issue type
 */
function formatIssueType(issueType) {
  const typeMap = {
    'factual_inconsistency': 'Factual Error',
    'logical_fallacy': 'Logical Fallacy',
    'emotional_manipulation': 'Emotional Manipulation',
    'source_credibility': 'Questionable Source',
    'misleading_context': 'Misleading Context',
    'outdated_information': 'Outdated Information'
  };
  
  return typeMap[issueType] || issueType;
}