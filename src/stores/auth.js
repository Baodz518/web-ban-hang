export const getAvatar = (username) => {
  return localStorage.getItem(`avatar_${username}`) || '/images/default-avatar.png';
}

export const getBanner = (username) => {
  return localStorage.getItem(`banner_${username}`) || '/images/default-banner.png';
}

export const saveProfile = (username, profile) => {
  localStorage.setItem(`profile_${username}` , JSON.stringify(profile));
}

export const loadProfile = (username) => {
  const data = localStorage.getItem(`profile_${username}`)
  if (data) return JSON.parse(data)
  // Mặc định
  return {
    displayName: username,
    email: '',
    phone: '',
    birthday: ''
  }
}

export const saveSocialLinks = (username, links) => {
  localStorage.setItem(`social_${username}`, JSON.stringify(links));
}

export const loadSocialLinks = (username) => {
  const data = localStorage.getItem(`social_${username}`)
  if (data) return JSON.parse(data)
  return {
    facebook: '',
    discord: '',
    youtube: ''
  }
} 