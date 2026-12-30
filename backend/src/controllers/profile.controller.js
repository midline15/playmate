import { getMyProfile, updateMyProfile } from '../services/profile.service.js';

export async function getMe(request, response) {
  response.json({ data: await getMyProfile(request.auth.userId) });
}

export async function patchMe(request, response) {
  response.json({ data: await updateMyProfile(request.auth.userId, request.body) });
}
